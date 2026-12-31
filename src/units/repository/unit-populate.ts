// Only names are selected, so the owner's email and password are never loaded.
export const UNIT_POPULATE = [
  { path: 'country', select: 'name' },
  { path: 'city', select: 'name' },
  { path: 'unitCategory', select: 'name' },
  { path: 'user', select: 'name' },
];
