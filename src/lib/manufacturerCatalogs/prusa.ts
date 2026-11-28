import type { ManufacturerCatalog } from '../manufacturerColors';

export const PRUSA: ManufacturerCatalog = {
  name: 'Prusa',
  materials: [
    {
      material: 'PLA Basic',
      colors: [
        { name: 'Lipstick red', hex: '#FF0000' },
        { name: 'Azure blue', hex: '#3D8AD1' },
        { name: 'Pineapple Yellow', hex: '#E2E600' },
        { name: 'Roval blue', hex: '#002AFF' },
        { name: 'Lime green', hex: '#77DD69' },
        { name: 'Galaxy green', hex: '#153720' },
        { name: 'Simply green', hex: '#49F35D' },
        { name: 'Galaxy purple', hex: '#4B0977' },
        { name: 'Silver', hex: '#999AA0' },
        { name: 'Jet black', hex: '#000000' },
        { name: 'Glow green', hex: '#A5F76E' },
        { name: 'Lila', hex: '#DE9EE0' },
        { name: 'Prusa Orange', hex: '#FF4D08' },
        { name: 'Galaxy Black', hex: '#000000' },
      ],
    },
    {
      material: 'PLA+',
      colors: [
        { name: 'Lithophane', hex: '#FFFFFF' },
      ],
    },
    {
      material: 'PLA Matte',
      colors: [
        { name: 'Sweet mint', hex: '#A1E3E1' },
      ],
    },
    {
      material: 'PLA Sparkle',
      colors: [
        { name: 'Silver', hex: '#737373' },
      ],
    },
    {
      material: 'PLA Galaxy',
      colors: [
        { name: 'Silver', hex: '#999AA0' },
      ],
    },
    {
      material: 'PETG',
      colors: [
        { name: 'Slate Silver', hex: '#55575A' },
        { name: 'Turquoise Blue', hex: '#00FFEF' },
        { name: 'Signal Wei', hex: '#FFFFFF' },
        { name: 'Jet Black', hex: '#292B2B' },
        { name: 'Galaxy Black', hex: '#000000' },
        { name: 'Orange', hex: '#FF7B00' },
      ],
    },
    {
      material: 'PETG Translucent',
      colors: [
        { name: 'Clear', hex: '#FFFFFF' },
        { name: 'Violet', hex: '#EE82EE' },
      ],
    },
    {
      material: 'ABS',
      colors: [
        { name: 'Silver', hex: '#E6E8FA' },
        { name: 'Yellowgreen', hex: '#9ACD32' },
      ],
    },
  ],
};
