import React, { useState } from 'react'
import CSVUploader from './CSV/CSVUploader';
import { generateFakeBooks,   } from '../Components/utils/generateFakeBooks';
import type { Book } from '../Components/utils/generateFakeBooks';
import CsvTable from './CSV/CsvTable';


const BookCsv = () => {
   const [books, setBooks] = useState<Book[]>([]);

    const [originalData, setOriginalData] = useState<any[]>([]);
  const [tableData, setTableData] = useState<any[]>([]);

  console.log("originalData", originalData)

  const handleGenerate = () => {
    const newBook = generateFakeBooks(1)[0]; 
    setBooks((prev) => [...prev, newBook]); 
  };
  return (
   <div className="container py-4"
   
   >
  
    <CsvTable/>

     
    </div>
  )
}

export default BookCsv