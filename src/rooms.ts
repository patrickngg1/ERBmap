/** Room types and labels (UTA theme) */
export const ROOM_TYPES: Record<
  string,
  { label: string; color: string }
> = {
  office: { label: 'Office', color: '#0064b1' },
  lab: { label: 'Lab', color: '#065f46' },
  meeting: { label: 'Meeting', color: '#5b21b6' },
  cubicle: { label: 'Workstation', color: '#92400e' },
  corridor: { label: 'Corridor', color: '#374151' },
  stair: { label: 'Stairwell', color: '#7f1d1d' },
};

export type RoomInfo = {
  id: string;
  name: string;
  x: number;
  y: number;
  w: number;
  h: number;
  type: string;
};

/** Room data per floor (SVG coords 1056×816) */
export const FLOOR_ROOMS: Record<string, RoomInfo[]> = {
  ERB1: [
    { id: '101', name: 'Office 101', x: 57, y: 132, w: 36, h: 58, type: 'office' },
    { id: '102', name: 'Office 102', x: 98, y: 132, w: 36, h: 58, type: 'office' },
    { id: '103', name: 'Office 103', x: 138, y: 132, w: 77, h: 58, type: 'office' },
    { id: '104', name: 'Office 104', x: 680, y: 132, w: 56, h: 58, type: 'office' },
    { id: '105', name: 'Office 105', x: 742, y: 132, w: 56, h: 58, type: 'office' },
    { id: '106', name: 'Office 106', x: 802, y: 132, w: 56, h: 58, type: 'office' },
    { id: '107', name: 'Office 107', x: 864, y: 132, w: 54, h: 58, type: 'office' },
    { id: '108', name: 'Office 108', x: 158, y: 206, w: 56, h: 59, type: 'office' },
    { id: '109', name: 'Office 109', x: 220, y: 206, w: 36, h: 59, type: 'office' },
    { id: '110', name: 'Office 110', x: 619, y: 211, w: 56, h: 54, type: 'office' },
    { id: '111', name: 'Office 111', x: 680, y: 211, w: 56, h: 54, type: 'office' },
    { id: '112', name: 'Office 112', x: 742, y: 211, w: 56, h: 54, type: 'office' },
    { id: '113', name: 'Office 113', x: 802, y: 212, w: 56, h: 53, type: 'office' },
    { id: '114', name: 'Conference Room', x: 909, y: 304, w: 95, h: 111, type: 'meeting' },
    { id: 'STR1', name: 'Stairwell', x: 925, y: 156, w: 24, h: 88, type: 'stair' },
    { id: 'R01', name: 'Office R-1', x: 854, y: 393, w: 29, h: 21, type: 'office' },
    { id: 'R02', name: 'Office R-2', x: 901, y: 397, w: 13, h: 18, type: 'office' },
    { id: 'R03', name: 'Office R-3', x: 854, y: 419, w: 29, h: 21, type: 'office' },
    { id: 'R04', name: 'Office R-4', x: 901, y: 419, w: 29, h: 21, type: 'office' },
    { id: 'R05', name: 'Office R-5', x: 901, y: 515, w: 29, h: 21, type: 'office' },
    { id: 'COR1', name: 'Corridor', x: 867, y: 353, w: 50, h: 321, type: 'corridor' },
  ],
  ERB2: [
    { id: '201', name: 'Office 201', x: 98, y: 132, w: 35, h: 58, type: 'office' },
    { id: '202', name: 'Office 202', x: 179, y: 132, w: 56, h: 58, type: 'office' },
    { id: '203', name: 'Open Office / Lab', x: 679, y: 132, w: 238, h: 56, type: 'lab' },
    { id: '204', name: 'Office 204', x: 97, y: 206, w: 36, h: 60, type: 'office' },
    { id: '205', name: 'Office 205', x: 820, y: 255, w: 16, h: 42, type: 'office' },
    { id: '206', name: 'Office 206', x: 836, y: 255, w: 22, h: 42, type: 'office' },
    { id: 'C01', name: 'Workstation 1', x: 496, y: 240, w: 14, h: 25, type: 'cubicle' },
    { id: 'C02', name: 'Workstation 2', x: 515, y: 240, w: 16, h: 24, type: 'cubicle' },
    { id: 'C03', name: 'Workstation 3', x: 536, y: 240, w: 16, h: 24, type: 'cubicle' },
    { id: 'C04', name: 'Workstation 4', x: 556, y: 240, w: 16, h: 25, type: 'cubicle' },
    { id: 'C05', name: 'Workstation 5', x: 576, y: 240, w: 16, h: 24, type: 'cubicle' },
    { id: 'C06', name: 'Workstation 6', x: 597, y: 240, w: 15, h: 24, type: 'cubicle' },
    { id: 'C07', name: 'Workstation 7', x: 617, y: 240, w: 16, h: 25, type: 'cubicle' },
    { id: 'C08', name: 'Workstation 8', x: 637, y: 240, w: 16, h: 24, type: 'cubicle' },
    { id: 'C09', name: 'Workstation 9', x: 658, y: 240, w: 16, h: 24, type: 'cubicle' },
    { id: 'C10', name: 'Workstation 10', x: 678, y: 240, w: 16, h: 25, type: 'cubicle' },
    { id: 'C11', name: 'Workstation 11', x: 698, y: 240, w: 16, h: 24, type: 'cubicle' },
    { id: 'C12', name: 'Workstation 12', x: 719, y: 240, w: 16, h: 24, type: 'cubicle' },
    { id: 'C13', name: 'Workstation 13', x: 739, y: 240, w: 16, h: 25, type: 'cubicle' },
    { id: 'C14', name: 'Workstation 14', x: 760, y: 240, w: 16, h: 24, type: 'cubicle' },
    { id: 'C15', name: 'Workstation 15', x: 780, y: 240, w: 36, h: 25, type: 'cubicle' },
    { id: 'STR2', name: 'Stairwell', x: 933, y: 307, w: 31, h: 35, type: 'stair' },
  ],
  ERB3: [
    { id: 'CONF', name: 'Conference / Lecture Hall', x: 56, y: 70, w: 250, h: 27, type: 'meeting' },
    { id: 'LIB', name: 'Library / Open Study', x: 830, y: 90, w: 106, h: 61, type: 'lab' },
    { id: '301', name: 'Office 301', x: 99, y: 104, w: 17, h: 25, type: 'office' },
    { id: '302', name: 'Office 302', x: 121, y: 104, w: 16, h: 25, type: 'office' },
    { id: '303', name: 'Office 303', x: 142, y: 104, w: 16, h: 25, type: 'office' },
    { id: '304', name: 'Office 304', x: 164, y: 104, w: 16, h: 25, type: 'office' },
    { id: '305', name: 'Office 305', x: 228, y: 104, w: 16, h: 25, type: 'office' },
    { id: '306', name: 'Office 306', x: 249, y: 104, w: 16, h: 25, type: 'office' },
    { id: '307', name: 'Office 307', x: 270, y: 104, w: 16, h: 25, type: 'office' },
    { id: '308', name: 'Office 308', x: 292, y: 104, w: 16, h: 25, type: 'office' },
    { id: '309', name: 'Office 309', x: 390, y: 181, w: 14, h: 26, type: 'office' },
    { id: '310', name: 'Office 310', x: 409, y: 181, w: 17, h: 26, type: 'office' },
    { id: '311', name: 'Office 311', x: 452, y: 181, w: 16, h: 26, type: 'office' },
    { id: '312', name: 'Office 312', x: 473, y: 181, w: 16, h: 26, type: 'office' },
    { id: '313', name: 'Office 313', x: 537, y: 181, w: 16, h: 26, type: 'office' },
    { id: '314', name: 'Office 314', x: 580, y: 181, w: 16, h: 26, type: 'office' },
    { id: '315', name: 'Office 315', x: 601, y: 181, w: 16, h: 26, type: 'office' },
    { id: '316', name: 'Office 316', x: 622, y: 181, w: 16, h: 26, type: 'office' },
    { id: '317', name: 'Office 317', x: 708, y: 181, w: 16, h: 26, type: 'office' },
    { id: '318', name: 'Office 318', x: 729, y: 181, w: 16, h: 27, type: 'office' },
    { id: '319', name: 'Office 319', x: 750, y: 181, w: 17, h: 26, type: 'office' },
    { id: '320', name: 'Office 320', x: 772, y: 181, w: 16, h: 26, type: 'office' },
  ],
};
