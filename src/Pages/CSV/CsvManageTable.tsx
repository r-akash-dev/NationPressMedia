import React from 'react'
import { Table, Button, Form, Container, Row, Col } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';
import { useAppDispatch, useAppSelector } from '../../Store/hooks/useAppDispatch';
import Papa from 'papaparse';
import { saveAs } from 'file-saver';
import { deleteCsvFile } from '../../Store/features/CSV/csvSclice';



const CsvManageTable = () => {
    const csvFiles = useAppSelector((state) => state.csv.files);
    const rowsPerPage = 10; // Change this to your preferred pagination size

    const navigate = useNavigate()
    const handleMovetoupload = () => {
        navigate("/csv")
    };


    const handleExport = (data: any[], fileName: string) => {
        const csv = Papa.unparse(data);
        const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
        saveAs(blob, fileName);
    };

    const handleView = (fileName: string) => {
        navigate(`/csv/view/${fileName}`);
    };

    const handleEdit = (fileName: string) => {
        navigate(`/csv/edit/${fileName}`);
    };

    const dispatch = useAppDispatch();
    return (
        <Container className="my-4" >
            <Row className="mb-4">
                <Col className="d-flex justify-content-between">
                    <h3 className="text-center responsive-heading">CSV Table</h3>
                    <Button
                        variant="success"
                        className="bg-success responsive-btn-text"
                        size="sm"
                        onClick={() => navigate('/csv')}
                    >
                        <b>Upload CSV</b>
                    </Button>
                </Col>
            </Row>

            {csvFiles.length == 0 && (
                <>
                    <Table bordered hover responsive>
                        <thead>
                            <tr>
                                <th>File Name</th>
                                <th>Row Count</th>
                                <th>Page Count</th>
                                <th>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {csvFiles.map((file, index) => {
                                const rowCount = file.data.length;
                                const pageCount = Math.ceil(rowCount / rowsPerPage);

                                return (
                                    <tr key={index}>
                                        <td>{file.fileName}</td>
                                        <td>{rowCount}</td>
                                        <td>{pageCount}</td> {/* Show total pages */}
                                        <td>
                                            <Button
                                                variant="info"
                                                size="sm"
                                                className="me-2 mt-1 mb-1 bg-white text-info"
                                                onClick={() => handleView(file.fileName)}
                                            >
                                                View
                                            </Button>
                                            <Button
                                                variant="warning"
                                                size="sm"
                                                className="me-2 mt-1 mb-1 bg-white text-warning"
                                                onClick={() => handleEdit(file.fileName)}
                                            >
                                                Edit
                                            </Button>
                                            <Button
                                                variant="danger"
                                                size="sm"
                                                className="me-2 mt-1 mb-1 bg-white text-danger"
                                                onClick={() => dispatch(deleteCsvFile(file.fileName))}
                                            >
                                                Delete
                                            </Button>
                                            <Button
                                                variant="dark"
                                                size="sm"
                                                className="me-2 mt-1 mb-1 bg-white text-dark"
                                                onClick={() => handleExport(file.data, file.fileName)}
                                            >
                                                Export
                                            </Button>
                                        </td>
                                    </tr>
                                );
                            })}
                        </tbody>
                    </Table>
                    <div className=' container d-flex justify-content-center mt-4'>
                        <img src='/assets/csvimg.png'
                            onClick={() => navigate('/csv')}
                            width={100} height={100} className='img-fluid' alt="logo" />
                    </div>
                </>
            )}
            {csvFiles.length > 0 && (
                <Table bordered hover responsive>
                    <thead>
                        <tr>
                            <th>File Name</th>
                            <th>Row Count</th>
                            <th>Page Count</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {csvFiles.map((file, index) => {
                            const rowCount = file.data.length;
                            const pageCount = Math.ceil(rowCount / rowsPerPage);

                            return (
                                <tr key={index}>
                                    <td>{file.fileName}</td>
                                    <td>{rowCount}</td>
                                    <td>{pageCount}</td> {/* Show total pages */}
                                    <td>
                                        <div className="d-flex flex-wrap gap-2">
                                            <Button
                                                variant="info"
                                                size="sm"
                                                className="bg-white text-info mb-2 flex-grow-1"
                                                onClick={() => handleView(file.fileName)}
                                            >
                                                View
                                            </Button>

                                            <Button
                                                variant="warning"
                                                size="sm"
                                                className="bg-white text-warning mb-2 flex-grow-1"
                                                onClick={() => handleEdit(file.fileName)}
                                            >
                                                Edit
                                            </Button>

                                            <Button
                                                variant="danger"
                                                size="sm"
                                                className="bg-white text-danger mb-2 flex-grow-1"
                                                onClick={() => dispatch(deleteCsvFile(file.fileName))}
                                            >
                                                Delete
                                            </Button>

                                            <Button
                                                variant="dark"
                                                size="sm"
                                                className="bg-white text-dark mb-2 flex-grow-1"
                                                onClick={() => handleExport(file.data, file.fileName)}
                                            >
                                                Export
                                            </Button>
                                        </div>
                                    </td>


                                </tr>
                            );
                        })}
                    </tbody>
                </Table>
            )}
        </Container>

    )
}

export default CsvManageTable