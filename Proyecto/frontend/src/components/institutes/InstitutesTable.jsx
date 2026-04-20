import React, { useEffect, useState } from "react";
import { MaterialReactTable } from 'material-react-table';
import { Box, Stack, Tooltip, IconButton } from "@mui/material";
import AddCircleIcon from "@mui/icons-material/AddCircle";
import EditIcon from "@mui/icons-material/Edit";
import InfoIcon from "@mui/icons-material/Info";
import DeleteIcon from "@mui/icons-material/Delete";
import { useDispatch, useSelector } from "react-redux";
import { fetchInstitutesStart, fetchInstitutesSuccess, fetchInstitutesFailure } from "../../store/slices/institutesSlice";
import axios from "axios";
import InstitutesModal from "./InstitutesModal";

const InstitutesColumns = [
    { accessorKey: "IdInstitutoOK", header: "ID OK", size: 30 },
    { accessorKey: "IdInstitutoBK", header: "ID BK", size: 30 },
    { accessorKey: "DesInstituto", header: "INSTITUTO", size: 150 },
    { accessorKey: "Alias", header: "ALIAS", size: 50 },
    { accessorKey: "Matriz", header: "MATRIZ", size: 30 },
    { accessorKey: "IdTipoGiroOK", header: "GIRO", size: 150 },
    { accessorKey: "IdInstitutoSupOK", header: "ID OK SUP", size: 30 },
];

const InstitutesTable = () => {
    const dispatch = useDispatch();
    const { data: InstitutesData, loading: loadingTable } = useSelector((state) => state.institutes);

    const [modalOpen, setModalOpen] = useState(false);
    const [selectedInstitute, setSelectedInstitute] = useState(null);
    const [isEditing, setIsEditing] = useState(false);

    useEffect(() => {
        async function fetchData() {
            try {
                dispatch(fetchInstitutesStart());
                const response = await axios.get("http://localhost:3000/api/v1/institutes");
                if (response.data && response.data.success) {
                    dispatch(fetchInstitutesSuccess(response.data.data[0]?.dataRes || response.data.data));
                } else {
                    dispatch(fetchInstitutesFailure("No data"));
                }
            } catch (error) {
                console.error("Error fetching institutes", error);
                dispatch(fetchInstitutesFailure(error.message));
            }
        }
        fetchData();
    }, [dispatch]);

    const handleDelete = async (row) => {
        if (!row || !row._id) return;
        try {
            await axios.delete(`http://localhost:3000/api/v1/institutes/${row._id}`);
            dispatch(fetchInstitutesStart());
            const resp = await axios.get("http://localhost:3000/api/v1/institutes");
            if (resp.data && resp.data.success) {
                dispatch(fetchInstitutesSuccess(resp.data.data));
            }
        } catch (e) {
            console.error("Error updating table after deletion", e);
        }
    };

    return (
        <Box>
            <Box>
                <MaterialReactTable
                    columns={InstitutesColumns}
                    data={InstitutesData || []}
                    state={{ isLoading: loadingTable }}
                    initialState={{ density: "compact", showGlobalFilter: true }}
                    enableRowSelection={true}
                    enableMultiRowSelection={false}
                    renderTopToolbarCustomActions={({ table }) => (
                        <>
                            {/* ------- BARRA DE ACCIONES ------ */}
                            <Stack direction="row" sx={{ m: 1 }}>
                                <Box>
                                    <Tooltip title="Agregar">
                                        <IconButton color="primary" onClick={() => { setIsEditing(false); setSelectedInstitute(null); setModalOpen(true); }}>
                                            <AddCircleIcon />
                                        </IconButton>
                                    </Tooltip>
                                    <Tooltip title="Editar">
                                        <IconButton color="secondary" onClick={() => {
                                            const selectedRaw = table.getSelectedRowModel().flatRows[0]?.original;
                                            if (selectedRaw) {
                                                setIsEditing(true);
                                                setSelectedInstitute(selectedRaw);
                                                setModalOpen(true);
                                            } else {
                                                alert("Selecciona un renglón para editar");
                                            }
                                        }}>
                                            <EditIcon />
                                        </IconButton>
                                    </Tooltip>
                                    <Tooltip title="Eliminar">
                                        <IconButton color="error" onClick={() => {
                                            const selectedRaw = table.getSelectedRowModel().flatRows[0]?.original;
                                            if (selectedRaw) {
                                                handleDelete(selectedRaw);
                                            } else {
                                                alert("Selecciona un renglón para borrar");
                                            }
                                        }}>
                                            <DeleteIcon />
                                        </IconButton>
                                    </Tooltip>
                                    <Tooltip title="Detalles ">
                                        <IconButton color="info">
                                            <InfoIcon />
                                        </IconButton>
                                    </Tooltip>
                                </Box>
                            </Stack>
                        </>
                    )}
                />
            </Box>
            <InstitutesModal open={modalOpen} setOpen={setModalOpen} instituteData={selectedInstitute} isEditing={isEditing} />
        </Box>
    );
};

export default InstitutesTable;
