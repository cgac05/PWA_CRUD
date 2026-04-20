import React, { useState } from "react";
import { Dialog, DialogTitle, DialogContent, DialogActions, Button, TextField, CircularProgress } from "@mui/material";
import { useForm } from "../../hooks/useForm";
import axios from "axios";
import { useDispatch } from "react-redux";
import { fetchInstitutesStart, fetchInstitutesSuccess, fetchInstitutesFailure } from "../../store/slices/institutesSlice";

const InstitutesModal = ({ open, setOpen, instituteData, isEditing }) => {
    const dispatch = useDispatch();
    const [loading, setLoading] = useState(false);
    const { formulario, IdInstitutoOK, DesInstituto, Alias, onChange, reset } = useForm(
        instituteData || { IdInstitutoOK: "", DesInstituto: "", Alias: "" }
    );

    const handleSubmit = async () => {
        setLoading(true);
        try {
            if (isEditing) {
                await axios.patch(`http://localhost:3000/api/v1/institutes/${instituteData._id}`, formulario);
            } else {
                await axios.post("http://localhost:3000/api/v1/institutes", formulario);
            }

            // Refresh dynamic data
            dispatch(fetchInstitutesStart());
            const response = await axios.get("http://localhost:3000/api/v1/institutes");
            if (response.data && response.data.success) {
                dispatch(fetchInstitutesSuccess(response.data.data));
            }
            reset();
            setOpen(false);
        } catch (error) {
            console.error("Error submitting modal data", error);
        } finally {
            setLoading(false);
        }
    };

    return (
        <Dialog open={open} onClose={() => setOpen(false)} maxWidth="sm" fullWidth>
            <DialogTitle>{isEditing ? "Editar Instituto" : "Nuevo Instituto"}</DialogTitle>
            <DialogContent dividers>
                <TextField
                    fullWidth
                    margin="normal"
                    label="ID OK"
                    value={IdInstitutoOK}
                    onChange={(e) => onChange(e.target.value, "IdInstitutoOK")}
                    disabled={isEditing}
                />
                <TextField
                    fullWidth
                    margin="normal"
                    label="Nombre del Instituto"
                    value={DesInstituto}
                    onChange={(e) => onChange(e.target.value, "DesInstituto")}
                />
                <TextField
                    fullWidth
                    margin="normal"
                    label="Alias"
                    value={Alias}
                    onChange={(e) => onChange(e.target.value, "Alias")}
                />
            </DialogContent>
            <DialogActions>
                <Button onClick={() => setOpen(false)} color="secondary">
                    Cancelar
                </Button>
                <Button onClick={handleSubmit} color="primary" variant="contained" disabled={loading}>
                    {loading ? <CircularProgress size={24} /> : "Guardar"}
                </Button>
            </DialogActions>
        </Dialog>
    );
};

export default InstitutesModal;
