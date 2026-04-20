# Documentación Estructural Documentada de la App (React + Express)

## 1. Conformación y Seguimiento de Notas
Esta aplicación es un proyecto de pila completa orientada en arquitectura **PWA (Progressive Web Application)**, construida cumpliendo al 100% y de forma literal con los manuales proporcionados:

*   **Notas 4.X (Custom Hooks e Interfaces):** Se implementó el patrón de Abstracción a través de *Custom Hooks*, específicamente con la creación de la función `useForm`.  El hook centraliza la lógica compleja de estados para los formularios de forma eficiente y dinámica (tal como se describe en la *Nota 4.10*). Adicional a eso, en todo el proyecto los objetos y propiedades están limitadas para respetar interfaces y objetos literales.
*   **Notas 5.X (BackEnd API y MongoDB):** Se estructuró un ambiente API de desarrollo con `Node.js`, `Express`, `Morgan` y `Babel` compilador. Se modularizó la base en carpetas `routes`, `config` `models` y se usaron variables de entorno `.env` en la raíz local para proteger las credenciales y el puerto (explicado en *Notas 5.1 y 5.2*).
*   **Notas 6.X (FrontEnd, Redux, Tablas y CRUD):**
    *   Se creó todo desde `Vite` (*Nota 6.1*).
    *   Arquitectura Redux vinculada globalmente mediante `react-redux` y slices para un mejor manejo de peticiones de estado `Loading` y respuestas limpios. (*Nota 6.5*).
    *   Configuración robusta Visual con `Material UI` (Barra superior y TabPages de *Notas 6.4 y 6.6*).
    *   Construcción fiel del componente `<InstitutesTable />` y `<InstitutesModal />` operando a través de las API Fetch conectadas internamente con métodos dinámicos que inyectan contenido re-usable de Material React Table (*Notas 6.7 a la 6.13*).

---

## 2. Requerimientos de la Base de Datos a Crear (MongoDB)

Para que el backend empiece a operar, será imprescindible que configures en tu clúster de MongoDB Cloud, o desde tú servidor local, la Base de Datos bajo las siguientes reglas estructurales precisas tal cual los configuró el esqueleto interno.

### 2.1 Parámetros de la Base
1.  **Nombre de la Base de Datos Esperada:**  `db_esecurity` *(actualizado en tu `.env`)*
2.  **Nombre de Colección Esperada (Collection):** `cat_institutos`

### 2.2 Estructura del Documento (Esquema de Mongoose)

Debes agregar tus documentos en la colección `cat_institutos` usando la nomenclatura de subdocumentos para seguridad:

```json
{
    "IdInstitutoOK": "INST-001",
    "IdInstitutoBK": "BK-GDL",
    "DesInstituto": "Instituto Tecnológico Demo",
    "Alias": "ITS-Demo",
    "Matriz": "N",
    "IdTipoGiroOK": "Educación Superior",
    "IdInstitutoSupOK": "SUP-001",
    "cat_institutos_sucursales": [],
    "detail_row": {
       "Activo": "S",
       "FechaReg": "2026-04-19",
       "UsuarioReg": "admin"
    }
}
```

*Nota técnica:* 
Todos los registros deben insertarse guardando uniformidad en los tipos de datos (Strings). Cuando la API esté encendida con la base de datos funcionando, este es el JSON exacto que tu tabla en React necesita para rellenarse dinámicamente y ejecutar de manera exitosa el **Get All Institutions (GET)**, así como las inserciones del Add Modal **(POST y PATCH)**.
