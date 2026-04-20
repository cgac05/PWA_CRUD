import { useState } from "react";

// ACCG: Custom Hook fundamental (Nota 4.8 y 4.10). Separa del lado UI la lógica matemática iterativa de cambios en Inputs.
export const useForm = (initialState = {}) => {
    // CHCD: Implementa la variable reactiva atada a un render re-dibujable al cambio del estado local (useState)
    const [formulario, setFormulario] = useState(initialState);

    // FSBA: Función estandarizada de cambios que mapea la alteración sin reciclar los objetos previos gracias al Spreed(...)
    const onChange = (value, campo) => {
        setFormulario({
            ...formulario,
            [campo]: value, // PVJA: Busca el "campo" string dentro del objeto y le asigna el nuevo valor inyectado por el TextField
        });
    };

    // SUMA: Metodo complementario del Hook para restaurar todo el layout inicial y vaciar formularios para reciclarlos
    const reset = () => {
        setFormulario(initialState);
    };

    // ACCG: Hook exporta la estructura desestructurada del formulario y también las funciones en uso.
    return {
        ...formulario,
        formulario,
        onChange,
        reset,
    };
};
