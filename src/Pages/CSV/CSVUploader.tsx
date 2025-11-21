import React, { useRef, useState } from 'react';
import Papa from 'papaparse';

interface Props {
  setOriginalData: (data: any[]) => void;
  setTableData: (data: any[]) => void;
}

const CSVUploader: React.FC<Props> = ({ setOriginalData, setTableData }) => {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    setSelectedFile(file || null);
  };

  const handleSubmit = () => {
    if (!selectedFile) return;

    Papa.parse(selectedFile, {
      header: true,
      skipEmptyLines: true,
      complete: (results) => {
        setOriginalData(results.data);
        setTableData(results.data);
        setSelectedFile(null); // clear file in state

        // Clear the file input field
        if (fileInputRef.current) {
          fileInputRef.current.value = '';
        }
      },
    });
  };

  return (
    <div className="mb-4">
      <input
        type="file"
        accept=".csv"
        onChange={handleFileChange}
        className="form-control"
        ref={fileInputRef}
      />

      <button
        className="btn btn-primary mt-2"
        onClick={handleSubmit}
        disabled={!selectedFile}
      >
        Upload CSV
      </button>
    </div>
  );
};

export default CSVUploader;
