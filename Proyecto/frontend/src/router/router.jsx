import { createBrowserRouter } from "react-router-dom";
import App from "../App";
import InstitutesTable from "../components/institutes/InstitutesTable";

export const router = createBrowserRouter([
    {
        path: "/",
        element: <App />,
        children: [
            {
                path: "/",
                element: <div>Home Page - Selecciona una pestaña arriba</div>,
            },
            {
                path: "/institutes",
                element: <InstitutesTable />,
            }
        ]
    },
]);
