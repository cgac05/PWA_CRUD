import { createTheme } from '@mui/material/styles';

const theme = createTheme({
    palette: {
        mode: 'dark',
        primary: {
            main: '#7b1fa2', // Vibrant Purple
            light: '#ae52d4',
            dark: '#4a0072',
            contrastText: '#ffffff',
        },
        secondary: {
            main: '#00e5ff', // Cyan
            light: '#6effff',
            dark: '#00b2cc',
            contrastText: '#000000',
        },
        background: {
            default: '#0f0f13',
            paper: '#1a1a24',
        },
        error: {
            main: '#ff3d00',
        },
    },
    typography: {
        fontFamily: '"Outfit", "Inter", "Roboto", "Helvetica", "Arial", sans-serif',
        h1: {
            fontWeight: 700,
        },
        h2: {
            fontWeight: 600,
        },
    },
    shape: {
        borderRadius: 12,
    },
    components: {
        MuiButton: {
            styleOverrides: {
                root: {
                    textTransform: 'none',
                    boxShadow: 'none',
                    '&:hover': {
                        boxShadow: '0px 4px 15px rgba(123, 31, 162, 0.4)',
                    },
                    transition: 'all 0.3s ease-in-out',
                },
            },
        },
        MuiPaper: {
            styleOverrides: {
                root: {
                    backgroundImage: 'none',
                },
            },
        },
    },
});

export default theme;
