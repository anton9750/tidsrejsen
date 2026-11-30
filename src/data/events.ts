import type { CuratedEvent } from '../types/content'

/**
 * Hand-picked events with coordinates. Titles are the Wikipedia article names in
 * Danish (da) and English (en); the detail page fetches the article in the chosen language.
 */
export const CURATED_EVENTS: CuratedEvent[] = [
  { id: 'egypt-pyramide', year: -2560, topic: 'kultur', country: 'Egypt', lat: 29.98, lng: 31.13, title: { da: 'Cheops-pyramiden', en: 'Great Pyramid of Giza' } },
  { id: 'qin', year: -221, topic: 'politik', country: 'China', lat: 34.27, lng: 108.95, title: { da: 'Qin-dynastiet', en: 'Qin dynasty' } },
  { id: 'rom-vest', year: 476, topic: 'krig', country: 'Italy', lat: 41.89, lng: 12.49, title: { da: 'Vestromerske rige', en: 'Western Roman Empire' } },
  { id: 'lindisfarne', year: 793, topic: 'krig', country: 'United Kingdom', lat: 55.67, lng: -1.8, title: { da: 'Lindisfarne', en: 'Lindisfarne' } },
  { id: 'magna-carta', year: 1215, topic: 'politik', country: 'United Kingdom', lat: 51.44, lng: -0.56, title: { da: 'Magna Carta', en: 'Magna Carta' } },
  { id: 'hastings', year: 1066, topic: 'krig', country: 'United Kingdom', lat: 50.91, lng: 0.49, title: { da: 'Slaget ved Hastings', en: 'Battle of Hastings' } },
  { id: 'konstantinopel', year: 1453, topic: 'krig', country: 'Turkey', lat: 41.01, lng: 28.97, title: { da: 'Konstantinopels fald', en: 'Fall of Constantinople' } },
  { id: 'gutenberg', year: 1455, topic: 'kultur', country: 'Germany', lat: 49.99, lng: 8.27, title: { da: 'Johannes Gutenberg', en: 'Johannes Gutenberg' } },
  { id: 'columbus', year: 1492, topic: 'opdagelse', country: 'Bahamas', lat: 24.0, lng: -74.5, title: { da: 'Christoffer Columbus', en: 'Christopher Columbus' } },
  { id: 'industriel', year: 1760, topic: 'videnskab', country: 'United Kingdom', lat: 53.48, lng: -2.24, title: { da: 'Den industrielle revolution', en: 'Industrial Revolution' } },
  { id: 'uafhaengighed', year: 1776, topic: 'politik', country: 'United States', lat: 39.95, lng: -75.16, title: { da: 'Uafhængighedserklæringen', en: 'United States Declaration of Independence' } },
  { id: 'bastillen', year: 1789, topic: 'politik', country: 'France', lat: 48.85, lng: 2.37, title: { da: 'Stormen på Bastillen', en: 'Storming of the Bastille' } },
  { id: 'napoleon-kroning', year: 1804, topic: 'politik', country: 'France', lat: 48.85, lng: 2.34, title: { da: 'Napoleon', en: 'Napoleon' } },
  { id: 'waterloo', year: 1815, topic: 'krig', country: 'Belgium', lat: 50.68, lng: 4.41, title: { da: 'Slaget ved Waterloo', en: 'Battle of Waterloo' } },
  { id: 'junigrundloven', year: 1849, topic: 'politik', country: 'Denmark', lat: 55.68, lng: 12.57, title: { da: 'Junigrundloven', en: 'Constitution of Denmark' } },
  { id: 'meiji', year: 1868, topic: 'politik', country: 'Japan', lat: 35.68, lng: 139.69, title: { da: 'Meiji-restaurationen', en: 'Meiji Restoration' } },
  { id: 'wright', year: 1903, topic: 'videnskab', country: 'United States', lat: 36.01, lng: -75.67, title: { da: 'Wright-brødrene', en: 'Wright brothers' } },
  { id: 'penicillin', year: 1928, topic: 'videnskab', country: 'United Kingdom', lat: 51.51, lng: -0.13, title: { da: 'Penicillin', en: 'Penicillin' } },
  { id: 'versailles', year: 1919, topic: 'politik', country: 'France', lat: 48.8, lng: 2.12, title: { da: 'Versailles-traktaten', en: 'Treaty of Versailles' } },
  { id: 'revolution-rusland', year: 1917, topic: 'politik', country: 'Russia', lat: 59.94, lng: 30.31, title: { da: 'Den russiske revolution', en: 'Russian Revolution' } },
  { id: 'ww2', year: 1939, topic: 'krig', country: 'Poland', lat: 52.23, lng: 21.01, title: { da: 'Anden verdenskrig', en: 'World War II' } },
  { id: 'stalingrad', year: 1942, topic: 'krig', country: 'Russia', lat: 48.71, lng: 44.51, title: { da: 'Slaget ved Stalingrad', en: 'Battle of Stalingrad' } },
  { id: 'cuba', year: 1962, topic: 'politik', country: 'Cuba', lat: 23.11, lng: -82.37, title: { da: 'Cubakrisen', en: 'Cuban Missile Crisis' } },
  { id: 'indien', year: 1947, topic: 'politik', country: 'India', lat: 28.61, lng: 77.21, title: { da: 'Delingen af Indien', en: 'Partition of India' } },
  { id: 'apollo', year: 1969, topic: 'videnskab', country: 'United States', lat: 28.57, lng: -80.65, title: { da: 'Apollo 11', en: 'Apollo 11' } },
  { id: 'tjernobyl', year: 1986, topic: 'videnskab', country: 'Ukraine', lat: 51.39, lng: 30.1, title: { da: 'Tjernobylulykken', en: 'Chernobyl disaster' } },
  { id: 'berlinmuren', year: 1989, topic: 'politik', country: 'Germany', lat: 52.52, lng: 13.4, title: { da: 'Berlinmuren', en: 'Fall of the Berlin Wall' } },
]
