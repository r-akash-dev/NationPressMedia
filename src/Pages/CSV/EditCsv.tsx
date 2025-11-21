import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Table, Button, Form, Container } from 'react-bootstrap';
import { useAppSelector, useAppDispatch } from '../../Store/hooks/useAppDispatch';
import { updateCsvData } from '../../Store/features/CSV/csvSclice';
import { BsArrowUpShort, BsArrowDownShort } from 'react-icons/bs';


const EditCsv = () => {
    const { fileName } = useParams();
    const dispatch = useAppDispatch();
    const navigate = useNavigate();
    const [searchTerm, setSearchTerm] = useState('');
    const [modifiedRows, setModifiedRows] = useState<Set<number>>(new Set());
    const [modifiedCells, setModifiedCells] = useState<Set<string>>(new Set());

    const [sortConfig, setSortConfig] = useState<{
        key: string;
        direction: 'asc' | 'desc';
    } | null>(null);



    const csvFile = useAppSelector((state) =>
        state.csv.files.find((f) => f.fileName === fileName)
    );

    const [data, setData] = useState(csvFile?.data || []);
    const headers = csvFile?.headers || [];
    const [newRow, setNewRow] = useState<{ [key: string]: string }>({});

    if (!csvFile) return <p>File not found</p>;

    const handleInputChange = (rowIndex: number, field: string, value: string) => {
        const updated = [...data];
        const updatedRow = { ...updated[rowIndex] }; // clone the row to avoid mutating a frozen object
        updatedRow[field] = value;
        updated[rowIndex] = updatedRow;
        setData(updated);

        const cellKey = `${rowIndex}-${field}`;
        setModifiedCells((prev) => new Set(prev).add(cellKey));
    };

    const handleAddRow = () => {
        const filledRow: { [key: string]: string } = {};
        headers.forEach((header) => {
            filledRow[header] = newRow[header] || '';
        });
        setData([...data, filledRow]);
        setNewRow({});
    };

    const handleDeleteRow = (index: number) => {
        const updated = [...data];
        updated.splice(index, 1);
        setData(updated);
    };

    const handleSave = () => {
        if (!fileName) return;
        dispatch(updateCsvData({ fileName, data }));
        setModifiedCells(new Set());
        navigate('/csvlist'); // go back after save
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


    useEffect(() => {
        if (headers.length > 0 && data.length > 0 && !sortConfig) {
            handleSort(headers[0]); // Initial sort by first column
        }
    }, [headers, data]);

    const handleAddColumn = () => {
        const newHeader = `Column${headers.length + 1}`;
        const updatedHeaders = [...headers, newHeader];

        const updatedData = data.map((row) => ({
            ...row,
            [newHeader]: '',
        }));

        setData(updatedData);
        csvFile.headers = updatedHeaders;
    };


    const handleEditHeader = (index: number, newHeader: string) => {
        const updatedHeaders = [...headers];
        const oldHeader = updatedHeaders[index];
        updatedHeaders[index] = newHeader;

        // Update all row data keys
        const updatedData = data.map((row) => {
            const newRow = { ...row };
            newRow[newHeader] = newRow[oldHeader];
            delete newRow[oldHeader];
            return newRow;
        });

        setData(updatedData);
        // Update headers state
        csvFile.headers = updatedHeaders;
    };

    const filteredData = data.filter((row) =>
        Object.values(row).some((value) =>
            value.toLowerCase().includes(searchTerm.toLowerCase())
        )
    );


    return (
        <Container className="my-4"
          
        >
            <h4 className='mb-3'>Editing: {csvFile.fileName}</h4>

            <Form.Group className="mb-3" controlId="search">
                <Form.Control
                    type="text"
                    placeholder="Search rows..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                />
            </Form.Group>

            <div className="table-responsive">
                <Table bordered striped hover size="sm" responsive>
                    <thead>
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
                            <th>Actions</th>

                        </tr>
                    </thead>
                    <tbody>
                        {filteredData.map((row) => {
                            const originalIndex = data.findIndex((r) => r === row);

                            return (
                                <tr key={originalIndex}>
                                    {headers.map((header) => {
                                        const cellKey = `${originalIndex}-${header}`;
                                        const isModified = modifiedCells.has(cellKey);

                                        return (
                                            <td key={header} className={isModified ? 'table-warning' : ''}>
                                                <Form.Control
                                                    type="text"
                                                    value={row[header]}
                                                    onChange={(e) =>
                                                        handleInputChange(originalIndex, header, e.target.value)
                                                    }
                                                />
                                            </td>
                                        );
                                    })}
                                    <td>
                                        <Button
                                            variant="danger"
                                            size="sm"
                                            onClick={() => handleDeleteRow(originalIndex)}
                                        >
                                            Delete
                                        </Button>
                                    </td>
                                </tr>
                            );
                        })}



                        <tr>
                            {headers.map((header) => (
                                <td key={header}>
                                    <Form.Control
                                        type="text"
                                        value={newRow[header] || ''}
                                        onChange={(e) =>
                                            setNewRow({ ...newRow, [header]: e.target.value })
                                        }
                                    />
                                </td>
                            ))}
                            <td>
                                <Button variant="success" size="sm" onClick={handleAddRow}>
                                    Add
                                </Button>
                            </td>
                        </tr>
                    </tbody>
                </Table>
            </div>
            <div className="text-end mt-3">
                <Button variant="primary" onClick={handleSave}>
                    Save Changes
                </Button>
            </div>
        </Container>
    );
};

export default EditCsv;
