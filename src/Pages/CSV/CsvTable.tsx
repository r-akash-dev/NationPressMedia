import React, { useEffect, useState } from 'react';
import { Table, Button, Form, Container, Row, Col } from 'react-bootstrap';
import Papa from 'papaparse';
import { saveAs } from 'file-saver';
import { useNavigate } from 'react-router-dom';
import { addCsvFile } from '../../Store/features/CSV/csvSclice';
import { useAppDispatch } from '../../Store/hooks/useAppDispatch';
import { BsArrowUpShort, BsArrowDownShort } from 'react-icons/bs';

interface RowData {
  [key: string]: string;
}

const CsvTable: React.FC = () => {
  const [data, setData] = useState<RowData[]>([]);
  const [headers, setHeaders] = useState<string[]>([]);
  const [newRow, setNewRow] = useState<RowData>({});
  const [fileName, setFileName] = useState<string>('')
  const [modifiedCells, setModifiedCells] = useState<Set<string>>(new Set());
  const [searchTerm, setSearchTerm] = useState('');
  const [sortConfig, setSortConfig] = useState<{
    key: string;
    direction: 'asc' | 'desc';
  } | null>(null);




  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setFileName(file.name);

    Papa.parse<RowData>(file, {
      header: true,
      skipEmptyLines: true,
      complete: (results) => {
        setData(results.data);
        setHeaders(results.meta.fields || []);
      },
    });
  };

  const handleInputChange = (index: number, field: string, value: string) => {
    const updatedData = [...data];
    updatedData[index][field] = value;
    setData(updatedData);

    const cellKey = `${index}-${field}`;
    setModifiedCells((prev) => new Set(prev).add(cellKey));


  };

  const handleNewRowChange = (field: string, value: string) => {
    setNewRow({ ...newRow, [field]: value });
  };

  const handleAddRow = () => {
    const filledRow: RowData = {};
    headers.forEach((h) => {
      filledRow[h] = newRow[h] || '';
    });
    setData([...data, filledRow]);
    setNewRow({});
  };

  const handleDeleteRow = (index: number) => {
    const updatedData = [...data];
    updatedData.splice(index, 1);
    setData(updatedData);
  };

  const handleExport = () => {
    const csv = Papa.unparse(data);
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    saveAs(blob, 'edited_data.csv');
  };

  const navigate = useNavigate()
  const dispatch = useAppDispatch();

  const handleMovetooveralltable = () => {
    if (!fileName || headers.length === 0 || data.length === 0) {
      alert('Please upload a valid CSV file before moving to the table.');
      return;
    }

    dispatch(addCsvFile({
      fileName,
      headers,
      data,
    }));

    navigate('/csvlist');
  };


  const handleSort = (key: string) => {
    let direction: 'asc' | 'desc' = 'asc';
    if (sortConfig?.key === key && sortConfig.direction === 'asc') {
      direction = 'desc';
    }

    const sortedData = [...data].sort((a, b) => {
      const valA = a[key]?.toLowerCase?.() ?? '';
      const valB = b[key]?.toLowerCase?.() ?? '';

      if (!isNaN(Number(valA)) && !isNaN(Number(valB))) {
        return direction === 'asc'
          ? Number(valA) - Number(valB)
          : Number(valB) - Number(valA);
      }

      return direction === 'asc'
        ? valA.localeCompare(valB)
        : valB.localeCompare(valA);
    });

    setData(sortedData);
    setSortConfig({ key, direction });
  };

  // Auto sort on first render by the first header (if exists)
  useEffect(() => {
    if (headers.length > 0 && data.length > 0 && !sortConfig) {
      handleSort(headers[0]); // Initial sort by first column
    }
  }, [headers, data]);





  return (
    <Container className="my-4">
      <Row className="mb-4">
        <Col className='d-flex justify-content-between'>
          <h3 className="text-center responsive-heading ">CSV Upload and Editor</h3>

          {data.length > 0 && (
            <Button
              variant="success" className='bg-success responsive-btn-text'
              size="sm"
              onClick={() => handleMovetooveralltable()}

            >
              <b>Move To Table</b>
            </Button>
          )}
        </Col>
      </Row>

      <Row className="mb-3">
        <Col xs={12}>
          <Form.Control type="file" accept=".csv" onChange={handleFileUpload} />
        </Col>
      </Row>
      

      {data.length > 0 && (
        <>
          <div className="table-responsive">
            <Table bordered striped hover size="sm" responsive>
              <thead className="table-light">
                <tr>
                  {headers.map((header) => (
                    <th
                      key={header}
                      onClick={() => handleSort(header)}
                      style={{
                        cursor: 'pointer',
                        backgroundColor: sortConfig?.key === header ? '#e9ecef' : undefined,
                      }}
                    >
                      {header}
                      {sortConfig?.key === header && (
                        sortConfig.direction === 'asc' ? (
                          <BsArrowUpShort className="ms-1" />
                        ) : (
                          <BsArrowDownShort className="ms-1" />
                        )
                      )}
                    </th>

                  ))}
                  <th className='responsive-btn-text'>Actions</th>
                </tr>
              </thead>
              <tbody>
                {data.map((row, index) => (
                  <tr key={index}>
                    {headers.map((header) => {
                      const cellKey = `${index}-${header}`;
                      const isModified = modifiedCells.has(cellKey);

                      return (
                        <td key={header} className={isModified ? 'table-warning' : ''}>
                          <Form.Control
                            type="text"
                            value={row[header]}
                            onChange={(e) =>
                              handleInputChange(index, header, e.target.value)
                            }
                          />
                        </td>
                      );
                    })}
                    <td>
                      <Button
                        variant="danger"
                        size="sm"
                        onClick={() => handleDeleteRow(index)}
                      >
                        Delete
                      </Button>
                    </td>
                  </tr>
                ))}
                {/* New row inputs */}
                <tr>
                  {headers.map((header) => (
                    <td key={header}>
                      <Form.Control
                        type="text"
                        value={newRow[header] || ''}
                        onChange={(e) =>
                          handleNewRowChange(header, e.target.value)
                        }
                      />
                    </td>
                  ))}
                  <td>
                    <Button variant="success" className='bg-success' size="sm" onClick={handleAddRow}>
                      Add
                    </Button>
                  </td>
                </tr>
              </tbody>
            </Table>
          </div>

          <div className="text-center mt-4">
            <Button variant="primary" onClick={handleExport}>
              Export CSV
            </Button>
          </div>
        </>
      )}
    </Container>
  );
};

export default CsvTable;
