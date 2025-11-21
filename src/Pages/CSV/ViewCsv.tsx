import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { Table, Container } from 'react-bootstrap';
import { useAppSelector } from '../../Store/hooks/useAppDispatch';
import { BsArrowUpShort, BsArrowDownShort } from 'react-icons/bs';

const ViewCsv = () => {
    const { fileName } = useParams();
    const csvFile = useAppSelector((state) =>
        state.csv.files.find((f) => f.fileName === fileName)
    );
    const headers = csvFile?.headers || [];
    const [sortConfig, setSortConfig] = useState<{
        key: string;
        direction: 'asc' | 'desc';
    } | null>(null);


    if (!csvFile) return <p>File not found</p>;
    const [data, setData] = useState(csvFile?.data || []);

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
        <Container className="my-4"
           
        >
            <h4 className='mb-3'>Viewing: {csvFile.fileName}</h4>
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
                        </tr>
                    </thead>
                    <tbody>
                        {csvFile.data.map((row, index) => (
                            <tr key={index}>
                                {csvFile.headers.map((header) => (
                                    <td key={header}>{row[header]}</td>
                                ))}
                            </tr>
                        ))}
                    </tbody>
                </Table>
            </div>
        </Container>
    );
};

export default ViewCsv;
