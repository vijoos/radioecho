import { Genre, Collection, Episode, OnThisDayEntry } from './types';

const BASE_URL = 'https://radioechoes.com';

export const genres: Genre[] = [
  { name: 'Adventure', episodeCount: 5177, icon: '🗺️' },
  { name: 'Comedy', episodeCount: 21145, icon: '😂' },
  { name: 'Detective', episodeCount: 10408, icon: '🔍' },
  { name: 'Drama', episodeCount: 19740, icon: '🎭' },
  { name: 'Espanol', episodeCount: 1880, icon: '🇪🇸' },
  { name: 'Historical', episodeCount: 6267, icon: '📜' },
  { name: 'Kids', episodeCount: 1146, icon: '👶' },
  { name: 'Miscellaneous', episodeCount: 6198, icon: '📦' },
  { name: 'Mystery', episodeCount: 2791, icon: '🕵️' },
  { name: 'News', episodeCount: 2285, icon: '📰' },
  { name: 'Patriotic', episodeCount: 87, icon: '🇺🇸' },
  { name: 'Quiz', episodeCount: 2448, icon: '❓' },
  { name: 'Religion', episodeCount: 1260, icon: '⛪' },
  { name: 'SciFi', episodeCount: 3653, icon: '🚀' },
  { name: 'Soap', episodeCount: 5024, icon: '📺' },
  { name: 'Sports', episodeCount: 1625, icon: '⚽' },
  { name: 'Talk', episodeCount: 459, icon: '🎙️' },
  { name: 'Thriller', episodeCount: 4887, icon: '😱' },
  { name: 'Variety', episodeCount: 27406, icon: '🎪' },
  { name: 'Western', episodeCount: 5244, icon: '🤠' },
  { name: 'WW2', episodeCount: 871, icon: '✈️' },
];

export const collections: Collection[] = [
  { id: 'a-christmas-carol-again-and-again', name: 'A Christmas Carol, Again and Again', description: "Scrooge, Tiny Tim and the three spirits, told again and again by radio's finest.", episodeCount: 114, icon: '📖' },
  { id: 'baby-its-cold-outside', name: "Baby It's Cold Outside", description: 'Winter warmth from the golden age of radio.', episodeCount: 16, icon: '❄️' },
  { id: 'christmas-on-the-radio', name: 'Christmas on the Radio', description: "Christmas shows from radio's golden age: comedies, dramas, carols and Christmas Eve specials.", episodeCount: 1226, icon: '🎄' },
  { id: 'ringing-in-the-new-year', name: 'Ringing In the New Year', description: "New Year's Eve parties, countdowns and resolutions.", episodeCount: 111, icon: '🥂' },
  { id: 'thanksgiving-on-the-radio', name: 'Thanksgiving on the Radio', description: 'Turkey, family and thanks: Thanksgiving shows from the golden age.', episodeCount: 196, icon: '🦃' },
];

export const recentEpisodes: Episode[] = [
  { id: 130234, series: 'TV Dinners', title: 'Episode 3 - The Happiest Days Of Your Life', date: '1997.12.31', duration: '00:14:43', size: '6.75 MB', genre: 'Comedy', addedDate: '11/29/26', playUrl: `${BASE_URL}/?page=play_download&mode=play&id=130234`, downloadUrl: `${BASE_URL}/?page=play_download&mode=download&id=130234` },
  { id: 130233, series: 'Three Country Stories By HE Bates', title: '3. Loss Of Pride', date: '1987.12.25', duration: '00:13:13', size: '6.06 MB', genre: 'Drama', addedDate: '11/29/26', playUrl: `${BASE_URL}/?page=play_download&mode=play&id=130233`, downloadUrl: `${BASE_URL}/?page=play_download&mode=download&id=130233` },
  { id: 130232, series: 'The Master And Margarita', title: 'Episode 4 Of 4 - The Fifth Dimension', date: '1992.11.28', duration: '00:57:03', size: '26.13 MB', genre: 'Drama', addedDate: '11/29/26', playUrl: `${BASE_URL}/?page=play_download&mode=play&id=130232`, downloadUrl: `${BASE_URL}/?page=play_download&mode=download&id=130232` },
  { id: 130231, series: 'The Goldfish Bowl', title: 'Series 1 Episode 3', date: '1998.09.09', duration: '00:13:50', size: '6.35 MB', genre: 'Comedy', addedDate: '11/29/26', playUrl: `${BASE_URL}/?page=play_download&mode=play&id=130231`, downloadUrl: `${BASE_URL}/?page=play_download&mode=download&id=130231` },
  { id: 130230, series: 'Thank You Mrs Fothergill', title: 'Episode 6 - The Alastair Wayne Show', date: '1979.01.14', duration: '00:27:13', size: '12.47 MB', genre: 'Comedy', addedDate: '11/29/26', playUrl: `${BASE_URL}/?page=play_download&mode=play&id=130230`, downloadUrl: `${BASE_URL}/?page=play_download&mode=download&id=130230` },
  { id: 130229, series: 'Short Stories', title: 'Weekend', date: '1979.11.30', duration: '00:14:06', size: '6.47 MB', genre: 'Drama', addedDate: '11/29/26', playUrl: `${BASE_URL}/?page=play_download&mode=play&id=130229`, downloadUrl: `${BASE_URL}/?page=play_download&mode=download&id=130229` },
  { id: 130228, series: 'Rent', title: 'Series 1 Episode 3', date: '1993.05.20', duration: '00:24:20', size: '11.15 MB', genre: 'Comedy', addedDate: '11/29/26', playUrl: `${BASE_URL}/?page=play_download&mode=play&id=130228`, downloadUrl: `${BASE_URL}/?page=play_download&mode=download&id=130228` },
  { id: 130226, series: 'Miscellaneous Plays', title: 'A Hard Time To Be A Father', date: '1995.11.09', duration: '00:57:29', size: '26.33 MB', genre: 'Drama', addedDate: '11/29/26', playUrl: `${BASE_URL}/?page=play_download&mode=play&id=130226`, downloadUrl: `${BASE_URL}/?page=play_download&mode=download&id=130226` },
  { id: 130224, series: 'Men Of Intelligence', title: 'Episode 6 Of 6 - Molecatcher', date: '1993.09.29', duration: '00:28:52', size: '13.23 MB', genre: 'Comedy', addedDate: '11/29/26', playUrl: `${BASE_URL}/?page=play_download&mode=play&id=130224`, downloadUrl: `${BASE_URL}/?page=play_download&mode=download&id=130224` },
  { id: 130221, series: 'Herbs - Pure And Simple', title: 'Series 1 Episode 4 - The Daisy Family', date: '2000.08.06', duration: '00:13:25', size: '6.16 MB', genre: 'Talk', addedDate: '11/29/26', playUrl: `${BASE_URL}/?page=play_download&mode=play&id=130221`, downloadUrl: `${BASE_URL}/?page=play_download&mode=download&id=130221` },
  { id: 130218, series: 'Hair In The Gate', title: 'Series 2 Episode 1', date: '1995.08.03', duration: '00:29:45', size: '13.63 MB', genre: 'Comedy', addedDate: '11/29/26', playUrl: `${BASE_URL}/?page=play_download&mode=play&id=130218`, downloadUrl: `${BASE_URL}/?page=play_download&mode=download&id=130218` },
  { id: 130217, series: 'Dads Army', title: 'A Jumbo Sized Problem', date: '1976.07.20', duration: '00:29:13', size: '13.39 MB', genre: 'Comedy', addedDate: '11/29/26', playUrl: `${BASE_URL}/?page=play_download&mode=play&id=130217`, downloadUrl: `${BASE_URL}/?page=play_download&mode=download&id=130217` },
  { id: 130216, series: 'A Bit Of Fry And Laurie', title: 'Second Bit', date: '1994.08.18', duration: '00:29:17', size: '13.42 MB', genre: 'Comedy', addedDate: '11/29/26', playUrl: `${BASE_URL}/?page=play_download&mode=play&id=130216`, downloadUrl: `${BASE_URL}/?page=play_download&mode=download&id=130216` },
  { id: 130215, series: 'Art Bell', title: 'Somewhere In Time - Open Lines - Anything Goes - Buried Alien Body', date: '1997.04.24', duration: '02:39:21', size: '72.96 MB', genre: 'Talk', addedDate: '11/28/26', playUrl: `${BASE_URL}/?page=play_download&mode=play&id=130215`, downloadUrl: `${BASE_URL}/?page=play_download&mode=download&id=130215` },
  { id: 130194, series: 'Short Stories', title: 'The Fallen Curtain', date: '1993.05.09', duration: '00:14:41', size: '6.74 MB', genre: 'Drama', addedDate: '11/27/26', playUrl: `${BASE_URL}/?page=play_download&mode=play&id=130194`, downloadUrl: `${BASE_URL}/?page=play_download&mode=download&id=130194` },
  { id: 130150, series: 'French - Theatre Radiophonique', title: 'Le Brigadier Mene Lenquete', date: '1973.03.28', duration: '00:38:03', size: '17.43 MB', genre: 'Drama', addedDate: '11/25/26', playUrl: `${BASE_URL}/?page=play_download&mode=play&id=130150`, downloadUrl: `${BASE_URL}/?page=play_download&mode=download&id=130150` },
  { id: 130140, series: 'Saturday Night Theatre', title: 'Accused Of Murder - Part 2 Of 2 - The Alabama Belle', date: '1997.08.09', duration: '00:45:32', size: '20.85 MB', genre: 'Drama', addedDate: '11/24/26', playUrl: `${BASE_URL}/?page=play_download&mode=play&id=130140`, downloadUrl: `${BASE_URL}/?page=play_download&mode=download&id=130140` },
  { id: 130097, series: 'Ken Dodd Collection', title: 'Series 02 Episode 05 - Palace Of Laughter', date: '1987.10.01', duration: '00:25:40', size: '11.77 MB', genre: 'Comedy', addedDate: '11/24/26', playUrl: `${BASE_URL}/?page=play_download&mode=play&id=130097`, downloadUrl: `${BASE_URL}/?page=play_download&mode=download&id=130097` },
  { id: 130096, series: 'World Theatre', title: 'Henry VI', date: '1970.06.08', duration: '01:58:58', size: '54.47 MB', genre: 'Drama', addedDate: '11/21/26', playUrl: `${BASE_URL}/?page=play_download&mode=play&id=130096`, downloadUrl: `${BASE_URL}/?page=play_download&mode=download&id=130096` },
  { id: 130085, series: 'The Churchill Years', title: 'Episode 6 Of 6 - One Day In May', date: '1990.04.11', duration: '00:42:23', size: '19.42 MB', genre: 'Historical', addedDate: '11/21/26', playUrl: `${BASE_URL}/?page=play_download&mode=play&id=130085`, downloadUrl: `${BASE_URL}/?page=play_download&mode=download&id=130085` },
  { id: 130073, series: 'The Big Story', title: 'A Search That Saved A Life', date: '1954.02.10', duration: '00:25:26', size: '11.66 MB', genre: 'Detective', addedDate: '11/20/26', playUrl: `${BASE_URL}/?page=play_download&mode=play&id=130073`, downloadUrl: `${BASE_URL}/?page=play_download&mode=download&id=130073` },
  { id: 130030, series: 'Casey Crime Photographer', title: 'The Deadly Wolf', date: '1950.11.02', duration: '00:25:34', size: '11.72 MB', genre: 'Detective', addedDate: '11/19/26', playUrl: `${BASE_URL}/?page=play_download&mode=play&id=130030`, downloadUrl: `${BASE_URL}/?page=play_download&mode=download&id=130030` },
  { id: 130029, series: 'And The Wall Came Tumbling Down', title: 'Episode 6 Of 6 - The Last Map', date: '1974.09.20', duration: '00:44:30', size: '20.38 MB', genre: 'WW2', addedDate: '11/19/26', playUrl: `${BASE_URL}/?page=play_download&mode=play&id=130029`, downloadUrl: `${BASE_URL}/?page=play_download&mode=download&id=130029` },
  { id: 130023, series: 'WROW', title: 'Aircheck', date: '1957.11.17', duration: '01:27:06', size: '39.89 MB', genre: 'Variety', addedDate: '11/13/26', playUrl: `${BASE_URL}/?page=play_download&mode=play&id=130023`, downloadUrl: `${BASE_URL}/?page=play_download&mode=download&id=130023` },
  { id: 130014, series: 'The Ziegfield Follies Of The Air', title: 'The Ziegfield Follies Of The Air', date: '1936.09.02', duration: '00:28:14', size: '12.94 MB', genre: 'Variety', addedDate: '11/13/26', playUrl: `${BASE_URL}/?page=play_download&mode=play&id=130014`, downloadUrl: `${BASE_URL}/?page=play_download&mode=download&id=130014` },
];

export const onThisDay: OnThisDayEntry[] = [
  { year: 1934, series: 'Kraft Music Hall', title: 'First Song Overture Dedicated To President Roosevelt Guest Yvonne Gall', id: 51535 },
  { year: 1936, series: 'Jack Benny Program', title: 'Buck Benny', id: 10118 },
  { year: 1940, series: 'Jack Armstrong The All American Boy', title: 'Luminous Dragon Eye Ring', id: 13960 },
  { year: 1941, series: '1941 Radio News', title: 'BBC - Winston Churchill - Address To Harrow School', id: 108323 },
  { year: 1948, series: 'Cornell Woolrich Collection', title: 'You Take Ballistics', id: 62038 },
  { year: 1955, series: 'Australian The Ford Show', title: 'Mel Torme', id: 124513 },
];

export function getPlayUrl(id: number): string {
  return `${BASE_URL}/?page=play_download&mode=play&id=${id}`;
}

export function getDownloadUrl(id: number): string {
  return `${BASE_URL}/?page=play_download&mode=download&id=${id}`;
}

export function getSeriesUrl(series: string): string {
  return `${BASE_URL}/?page=series&series=${encodeURIComponent(series)}`;
}

export function getGenreUrl(genre: string): string {
  return `${BASE_URL}/?page=genre&genre=${encodeURIComponent(genre)}`;
}

export function getCollectionUrl(id: string): string {
  return `${BASE_URL}/?page=collection&c=${id}`;
}

export function getRandomEpisode(): Episode {
  return recentEpisodes[Math.floor(Math.random() * recentEpisodes.length)];
}

export function searchEpisodes(query: string): Episode[] {
  const lower = query.toLowerCase();
  return recentEpisodes.filter(ep => 
    ep.series.toLowerCase().includes(lower) || 
    ep.title.toLowerCase().includes(lower) ||
    ep.genre.toLowerCase().includes(lower)
  );
}
