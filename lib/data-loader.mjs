import { read, utils } from 'xlsx';
import fs from 'fs';
import path from 'path';

export function loadFIRData() {
  const filePath = path.join(process.cwd(), 'data/Bengaluru_FIR_Synthetic_Dataset-7a3da5.xlsx');
  
  if (!fs.existsSync(filePath)) {
    console.warn(`FIR dataset not found at ${filePath}`);
    return {};
  }

  const buffer = fs.readFileSync(filePath);
  const workbook = read(buffer, { cellDates: true });
  
  const data = {};
  workbook.SheetNames.forEach(sheetName => {
    const sheet = workbook.Sheets[sheetName];
    data[sheetName] = utils.sheet_to_json(sheet);
  });

  return data;
}

export function getTableData(tableName) {
  const data = loadFIRData();
  return data[tableName] || [];
}
