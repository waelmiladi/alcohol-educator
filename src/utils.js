import { regions } from './data/regions';

export const calcUnits = (abv, volume, regionId = 'uk') =>
  regions[regionId].calc(abv, volume);
