export interface City {
  id: string
  name: string
  geonameid: number
}

export const cities: City[] = [
  { id: 'jerusalem', name: 'ירושלים', geonameid: 281184 },
  { id: 'telaviv', name: 'תל אביב', geonameid: 293397 },
  { id: 'haifa', name: 'חיפה', geonameid: 294801 },
  { id: 'beer-sheva', name: 'באר שבע', geonameid: 295620 },
  { id: 'eilat', name: 'אילת', geonameid: 295277 },
  { id: 'tzfat', name: 'צפת', geonameid: 293322 },
  { id: 'ashdod', name: 'אשדוד', geonameid: 295629 },
  { id: 'netanya', name: 'נתניה', geonameid: 294071 },
]
