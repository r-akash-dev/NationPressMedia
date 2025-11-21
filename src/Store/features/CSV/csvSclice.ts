import { createSlice } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';

export interface RowData {
  [key: string]: string;
}

export interface CsvFile {
  fileName: string;
  headers: string[];
  data: RowData[];
}

interface CsvState {
  files: CsvFile[];
}

const initialState: CsvState = {
  files: [],
};

const csvSlice = createSlice({
  name: 'csv',
  initialState,
  reducers: {
    addCsvFile: (state, action: PayloadAction<CsvFile>) => {
      state.files.push(action.payload);
    },
    updateCsvData: (
      state,
      action: PayloadAction<{
        fileName: string;
        data: RowData[];
      }>
    ) => {
      const file = state.files.find((f) => f.fileName === action.payload.fileName);
      if (file) {
        file.data = action.payload.data;
      }
    },
    deleteCsvFile: (state, action: PayloadAction<string>) => {
      state.files = state.files.filter((f) => f.fileName !== action.payload);
    },
    clearCsvFiles: (state) => {
      state.files = [];
    },
  },
});

export const { addCsvFile, updateCsvData, deleteCsvFile, clearCsvFiles } = csvSlice.actions;
export default csvSlice.reducer;
