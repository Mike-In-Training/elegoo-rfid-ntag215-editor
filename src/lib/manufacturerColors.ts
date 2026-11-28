import { ELEGOO } from './manufacturerCatalogs/elegoo';
import { OVERTURE } from './manufacturerCatalogs/overture';
import { HATCHBOX } from './manufacturerCatalogs/hatchbox';
import { _3DHOJOR } from './manufacturerCatalogs/3dhojor';
import { ANYCUBIC } from './manufacturerCatalogs/anycubic';
import { BAMBU_LAB } from './manufacturerCatalogs/bambu-lab';
import { CREALITY } from './manufacturerCatalogs/creality';
import { DEEPLEE } from './manufacturerCatalogs/deeplee';
import { ERYONE } from './manufacturerCatalogs/eryone';
import { FLASHFORGE } from './manufacturerCatalogs/flashforge';
import { GEEETECH } from './manufacturerCatalogs/geeetech';
import { INLAND } from './manufacturerCatalogs/inland';
import { KINGROON } from './manufacturerCatalogs/kingroon';
import { MATTERHACKERS } from './manufacturerCatalogs/matterhackers';
import { POLYMAKER } from './manufacturerCatalogs/polymaker';
import { PRUSA } from './manufacturerCatalogs/prusa';
import { PRUSAMENT } from './manufacturerCatalogs/prusament';
import { SUNLU } from './manufacturerCatalogs/sunlu';
import { ESUN } from './manufacturerCatalogs/esun';
import { SLIC3D } from './manufacturerCatalogs/slic3d';
import { MARSWORK } from './manufacturerCatalogs/marswork';

export interface ManufacturerColor {
  name: string;
  hex: string;
}

export interface MaterialColorSet {
  material: string;
  colors: ManufacturerColor[];
}

export interface ManufacturerCatalog {
  name: string;
  materials: MaterialColorSet[];
}

export const MANUFACTURER_CATALOGS: ManufacturerCatalog[] = [
  ELEGOO,
  _3DHOJOR,
  ANYCUBIC,
  BAMBU_LAB,
  CREALITY,
  DEEPLEE,
  ERYONE,
  ESUN,
  FLASHFORGE,
  GEEETECH,
  HATCHBOX,
  INLAND,
  KINGROON,
  MARSWORK,
  MATTERHACKERS,
  OVERTURE,
  POLYMAKER,
  PRUSA,
  PRUSAMENT,
  SLIC3D,
  SUNLU,
];

export function getManufacturerNames(): string[] {
  return MANUFACTURER_CATALOGS.map((m) => m.name);
}

export function getMaterialsForManufacturer(manufacturer: string): string[] {
  const catalog = MANUFACTURER_CATALOGS.find((m) => m.name === manufacturer);
  return catalog ? catalog.materials.map((m) => m.material) : [];
}

export function getColorsForMaterial(manufacturer: string, material: string): ManufacturerColor[] {
  const catalog = MANUFACTURER_CATALOGS.find((m) => m.name === manufacturer);
  if (!catalog) return [];
  const mat = catalog.materials.find((m) => m.material === material);
  return mat ? mat.colors : [];
}
