// // theme.js
// 'use client';

// import { createTheme } from '@mui/material/styles';

// // Shared Colors
// const PRIMARY_MAIN = '#64b5f6';     // Blue
// const SECONDARY_MAIN = '#ff9800';   // Orange

// const getTheme = (mode) =>
//   createTheme({
//     palette: {
//       mode,
//       primary: {
//         main: PRIMARY_MAIN,
//       },
//       secondary: {
//         main: SECONDARY_MAIN,
//       },
//       ...(mode === 'dark' && {
//         background: {
//           default: '#121212',
//           paper: 'rgba(255, 255, 255, 0.05)',
//           dropdown: 'rgba(255, 255, 255, 0.9)',
//           drawer: 'rgba(255, 255, 255, 0.9)',
//         },
//         text: {
//           primary: '#fff',
//           secondary: '#ccc',
//           dropdown: 'rgba(0, 0, 0,1)',
//           drawer: 'rgba(0, 0, 0,1)',
//         },
//       }),
//       ...(mode === 'light' && {
//         background: {
//           default: '#f5f5f5',
//           paper: '#fff',
//           dropdown: 'rgba(0, 0, 0, 0.9)',
//           drawer: 'rgba(0, 0, 0, 0.9)',
//         },
//         text: {
//           primary: '#000',
//           secondary: '#555',
//           dropdown: 'rgba(255, 255, 255,1)',
//           drawer: 'rgba(255, 255, 255,1)',
//         },
//       }),
//     },
//     typography: {
//       fontFamily: `'Inter', sans-serif`,
//     },
//     components: {
//       MuiPaper: {
//         styleOverrides: {
//           root: mode === 'dark'
//             ? {
//                 backdropFilter: 'blur(5px)',
//                 backgroundColor: 'rgba(255, 255, 255, 0.06)',
//                 border: '1px solid rgba(255, 255, 255, 0.08)',
//               }
//             : {},
//         },
//       },
//     },
//   });

// export default getTheme;

// // theme.js
// 'use client';

// import { createTheme } from '@mui/material/styles';

// const PRIMARY_MAIN = '#64b5f6';
// const SECONDARY_MAIN = '#ff9800';

// const getTheme = (mode) =>
//   createTheme({
//     palette: {
//       mode,
//       primary: {
//         main: PRIMARY_MAIN,
//         contrastText: '#ffffff',
//       },
//       secondary: {
//         main: SECONDARY_MAIN,
//         contrastText: '#000000',
//       },
//       background: {
//         default: mode === 'dark' ? '#121212' : '#f5f5f5',
//         paper: mode === 'dark' ? 'rgba(255, 255, 255, 0.05)' : '#ffffff',
//         dropdown: mode === 'dark' ? 'rgba(255, 255, 255, 0.85)' : 'rgba(0, 0, 0, 0.9)',
//         drawer: mode === 'dark' ? 'rgba(255, 255, 255, 0.85)' : 'rgba(0, 0, 0, 0.9)',
//       },
//       text: {
//         primary: mode === 'dark' ? '#ffffff' : '#000000',
//         secondary: mode === 'dark' ? '#cccccc' : '#555555',
//         dropdown: mode === 'dark' ? 'rgba(0, 0, 0, 1)' : 'rgba(255, 255, 255, 1)',
//         drawer: mode === 'dark' ? 'rgba(0, 0, 0, 1)' : 'rgba(255, 255, 255, 1)',
//       },
//     },
//     typography: {
//       fontFamily: `'Inter', sans-serif`,
//     },
//     components: {
//       MuiPaper: {
//         styleOverrides: {
//           root:
//             mode === 'dark'
//               ? {
//                   backdropFilter: 'blur(5px)',
//                   backgroundColor: 'rgba(255, 255, 255, 0.06)',
//                   border: '1px solid rgba(255, 255, 255, 0.08)',
//                 }
//               : {},
//         },
//       },
//     },
//     shadows: Array(25).fill(
//       mode === 'dark'
//         ? '0px 4px 20px rgba(255, 255, 255, 0.05)'
//         : '0px 1px 3px rgba(0, 0, 0, 0.2)'
//     ),
//   });

// export default getTheme;

// theme.js
// "use client";

// import { createTheme } from "@mui/material/styles";

// // Color palette with better harmony and visual appeal
// const COLOR_PALETTE = {
//   // Primary colors (main brand color)
//   primary: {
//     main: "#6366F1", // Softer, more modern purple-blue
//     light: "#818CF8", // Lighter variant
//     dark: "#4F46E5", // Darker variant
//     contrastText: "#FFFFFF",
//   },

//   // Secondary colors (accent color)
//   secondary: {
//     main: "#F59E0B", // Warm amber instead of harsh orange
//     light: "#FBBF24", // Lighter variant
//     dark: "#D97706", // Darker variant
//     contrastText: "#FFFFFF",
//   },

//   // Success colors
//   success: {
//     main: "#10B981", // Softer green
//     light: "#34D399",
//     dark: "#059669",
//     contrastText: "#FFFFFF",
//   },

//   // Error colors
//   error: {
//     main: "#EF4444", // Softer red
//     light: "#F87171",
//     dark: "#DC2626",
//     contrastText: "#FFFFFF",
//   },

//   // Warning colors
//   warning: {
//     main: "#F59E0B", // Consistent with secondary
//     light: "#FBBF24",
//     dark: "#D97706",
//     contrastText: "#FFFFFF",
//   },

//   // Info colors
//   info: {
//     main: "#3B82F6", // Blue
//     light: "#60A5FA",
//     dark: "#2563EB",
//     contrastText: "#FFFFFF",
//   },

//   // Dark mode backgrounds
//   dark: {
//     background: {
//       default: "#0F172A", // Deep blue-gray instead of pure black
//       paper: "rgba(30, 41, 59, 0.85)", // Dark blue-gray with transparency
//       dropdown: "rgba(30, 41, 59, 0.95)",
//       drawer: "rgba(30, 41, 59, 0.95)",
//       card: "rgba(30, 41, 59, 0.7)",
//     },
//     text: {
//       primary: "#F1F5F9", // Soft white
//       secondary: "#CBD5E1", // Light gray
//       disabled: "#64748B", // Medium gray
//       dropdown: "#FFFFFF",
//       drawer: "#FFFFFF",
//     },
//   },

//   // Light mode backgrounds
//   light: {
//     background: {
//       default: "#F8FAFC", // Very light blue-gray
//       paper: "#E5E5E5",
//       dropdown: "rgba(255, 255, 255, 0.98)",
//       drawer: "rgba(255, 255, 255, 0.98)",
//       card: "rgba(255, 255, 255, 0.9)",
//     },
//     text: {
//       primary: "#1E293B", // Dark blue-gray
//       secondary: "#64748B", // Medium gray
//       disabled: "#94A3B8", // Light gray
//       dropdown: "#1E293B",
//       drawer: "#1E293B",
//     },
//   },
// };

// const getTheme = (mode) =>
//   createTheme({
//     palette: {
//       mode,
//       primary: {
//         main: COLOR_PALETTE.primary.main,
//         light: COLOR_PALETTE.primary.light,
//         dark: COLOR_PALETTE.primary.dark,
//         contrastText: COLOR_PALETTE.primary.contrastText,
//       },
//       secondary: {
//         main: COLOR_PALETTE.secondary.main,
//         light: COLOR_PALETTE.secondary.light,
//         dark: COLOR_PALETTE.secondary.dark,
//         contrastText: COLOR_PALETTE.secondary.contrastText,
//       },
//       success: {
//         main: COLOR_PALETTE.success.main,
//         light: COLOR_PALETTE.success.light,
//         dark: COLOR_PALETTE.success.dark,
//         contrastText: COLOR_PALETTE.success.contrastText,
//       },
//       error: {
//         main: COLOR_PALETTE.error.main,
//         light: COLOR_PALETTE.error.light,
//         dark: COLOR_PALETTE.error.dark,
//         contrastText: COLOR_PALETTE.error.contrastText,
//       },
//       warning: {
//         main: COLOR_PALETTE.warning.main,
//         light: COLOR_PALETTE.warning.light,
//         dark: COLOR_PALETTE.warning.dark,
//         contrastText: COLOR_PALETTE.warning.contrastText,
//       },
//       info: {
//         main: COLOR_PALETTE.info.main,
//         light: COLOR_PALETTE.info.light,
//         dark: COLOR_PALETTE.info.dark,
//         contrastText: COLOR_PALETTE.info.contrastText,
//       },
//       background: {
//         default:
//           mode === "dark"
//             ? COLOR_PALETTE.dark.background.default
//             : COLOR_PALETTE.light.background.default,
//         paper:
//           mode === "dark"
//             ? COLOR_PALETTE.dark.background.paper
//             : COLOR_PALETTE.light.background.paper,
//         dropdown:
//           mode === "dark"
//             ? COLOR_PALETTE.dark.background.dropdown
//             : COLOR_PALETTE.light.background.dropdown,
//         drawer:
//           mode === "dark"
//             ? COLOR_PALETTE.dark.background.drawer
//             : COLOR_PALETTE.light.background.drawer,
//         card:
//           mode === "dark"
//             ? COLOR_PALETTE.dark.background.card
//             : COLOR_PALETTE.light.background.card,
//       },
//       text: {
//         primary:
//           mode === "dark"
//             ? COLOR_PALETTE.dark.text.primary
//             : COLOR_PALETTE.light.text.primary,
//         secondary:
//           mode === "dark"
//             ? COLOR_PALETTE.dark.text.secondary
//             : COLOR_PALETTE.light.text.secondary,
//         disabled:
//           mode === "dark"
//             ? COLOR_PALETTE.dark.text.disabled
//             : COLOR_PALETTE.light.text.disabled,
//         dropdown:
//           mode === "dark"
//             ? COLOR_PALETTE.dark.text.dropdown
//             : COLOR_PALETTE.light.text.dropdown,
//         drawer:
//           mode === "dark"
//             ? COLOR_PALETTE.dark.text.drawer
//             : COLOR_PALETTE.light.text.drawer,
//       },
//       divider:
//         mode === "dark" ? "rgba(255, 255, 255, 0.12)" : "rgba(0, 0, 0, 0.12)",
//     },
//     typography: {
//       fontFamily: `'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', 'Oxygen', 'Ubuntu', 'Cantarell', sans-serif`,
//       h1: {
//         fontWeight: 700,
//         fontSize: "2.5rem",
//         lineHeight: 1.2,
//       },
//       h2: {
//         fontWeight: 600,
//         fontSize: "2rem",
//         lineHeight: 1.3,
//       },
//       h3: {
//         fontWeight: 600,
//         fontSize: "1.75rem",
//         lineHeight: 1.3,
//       },
//       h4: {
//         fontWeight: 600,
//         fontSize: "1.5rem",
//         lineHeight: 1.4,
//       },
//       h5: {
//         fontWeight: 600,
//         fontSize: "1.25rem",
//         lineHeight: 1.4,
//       },
//       h6: {
//         fontWeight: 600,
//         fontSize: "1.125rem",
//         lineHeight: 1.4,
//       },
//       body1: {
//         fontSize: "1rem",
//         lineHeight: 1.6,
//       },
//       body2: {
//         fontSize: "0.875rem",
//         lineHeight: 1.5,
//       },
//       button: {
//         fontWeight: 600,
//         textTransform: "none", // More modern without uppercase
//       },
//     },
//     shape: {
//       borderRadius: 12, // Softer, more modern rounded corners
//     },
//     spacing: 8, // Base spacing unit
//     components: {
//       MuiCssBaseline: {
//         styleOverrides: {
//           body: {
//             scrollbarColor:
//               mode === "dark" ? "#6b7280 transparent" : "#cbd5e1 transparent",
//             "&::-webkit-scrollbar, & *::-webkit-scrollbar": {
//               width: 8,
//               height: 8,
//             },
//             "&::-webkit-scrollbar-thumb, & *::-webkit-scrollbar-thumb": {
//               borderRadius: 8,
//               backgroundColor: mode === "dark" ? "#6b7280" : "#cbd5e1",
//               minHeight: 24,
//             },
//             "&::-webkit-scrollbar-thumb:focus, & *::-webkit-scrollbar-thumb:focus":
//               {
//                 backgroundColor: mode === "dark" ? "#9ca3af" : "#94a3b8",
//               },
//             "&::-webkit-scrollbar-thumb:active, & *::-webkit-scrollbar-thumb:active":
//               {
//                 backgroundColor: mode === "dark" ? "#9ca3af" : "#94a3b8",
//               },
//             "&::-webkit-scrollbar-thumb:hover, & *::-webkit-scrollbar-thumb:hover":
//               {
//                 backgroundColor: mode === "dark" ? "#9ca3af" : "#94a3b8",
//               },
//             "&::-webkit-scrollbar-corner, & *::-webkit-scrollbar-corner": {
//               backgroundColor: "transparent",
//             },
//           },
//         },
//       },
//       MuiPaper: {
//         styleOverrides: {
//           root: {
//             backdropFilter: "blur(10px)",
//             backgroundImage: "none", // Remove default gradient
//             ...(mode === "dark"
//               ? {
//                   backgroundColor: COLOR_PALETTE.dark.background.paper,
//                   border: "1px solid rgba(255, 255, 255, 0.1)",
//                 }
//               : {
//                   backgroundColor: COLOR_PALETTE.light.background.paper,
//                   border: "1px solid rgba(0, 0, 0, 0.05)",
//                 }),
//           },
//         },
//         defaultProps: {
//           elevation: 0, // Remove default shadow for custom styling
//         },
//       },
//       MuiCard: {
//         styleOverrides: {
//           root: {
//             borderRadius: 16,
//             ...(mode === "dark"
//               ? {
//                   backgroundColor: COLOR_PALETTE.dark.background.card,
//                   border: "1px solid rgba(255, 255, 255, 0.08)",
//                 }
//               : {
//                   backgroundColor: COLOR_PALETTE.light.background.card,
//                   border: "1px solid rgba(0, 0, 0, 0.04)",
//                 }),
//           },
//         },
//       },
//       MuiButton: {
//         styleOverrides: {
//           root: {
//             borderRadius: 8,
//             fontWeight: 600,
//             padding: "8px 16px",
//             textTransform: "none",
//             transition: "all 0.2s ease-in-out",
//             "&:hover": {
//               transform: "translateY(-1px)",
//             },
//           },
//           contained: {
//             boxShadow:
//               "0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)",
//             "&:hover": {
//               boxShadow:
//                 "0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)",
//             },
//           },
//         },
//       },
//       MuiAppBar: {
//         styleOverrides: {
//           root: {
//             backdropFilter: "blur(10px)",
//             backgroundColor:
//               mode === "dark"
//                 ? "rgba(15, 23, 42, 0.8)"
//                 : "rgba(248, 250, 252, 0.8)",
//             borderBottom:
//               mode === "dark"
//                 ? "1px solid rgba(255, 255, 255, 0.1)"
//                 : "1px solid rgba(0, 0, 0, 0.05)",
//           },
//         },
//       },
//       MuiDrawer: {
//         styleOverrides: {
//           paper: {
//             backdropFilter: "blur(10px)",
//             borderRight:
//               mode === "dark"
//                 ? "1px solid rgba(255, 255, 255, 0.1)"
//                 : "1px solid rgba(0, 0, 0, 0.05)",
//           },
//         },
//       },
//       MuiTextField: {
//         styleOverrides: {
//           root: {
//             "& .MuiOutlinedInput-root": {
//               borderRadius: 8,
//               transition: "all 0.2s ease-in-out",
//             },
//           },
//         },
//       },
//     },
//     shadows:
//       mode === "dark"
//         ? [
//             "none",
//             "0px 2px 4px rgba(0, 0, 0, 0.1)",
//             "0px 4px 8px rgba(0, 0, 0, 0.1)",
//             "0px 6px 12px rgba(0, 0, 0, 0.1)",
//             "0px 8px 16px rgba(0, 0, 0, 0.1)",
//             ...Array(20).fill("0px 10px 20px rgba(0, 0, 0, 0.15)"),
//           ]
//         : [
//             "none",
//             "0px 2px 4px rgba(0, 0, 0, 0.05)",
//             "0px 4px 8px rgba(0, 0, 0, 0.05)",
//             "0px 6px 12px rgba(0, 0, 0, 0.05)",
//             "0px 8px 16px rgba(0, 0, 0, 0.05)",
//             ...Array(20).fill("0px 10px 20px rgba(0, 0, 0, 0.1)"),
//           ],
//   });

// export default getTheme;

"use client";

import { createTheme } from "@mui/material/styles";

// A more vibrant and modern color palette
const COLOR_PALETTE = {
  // Primary: A vibrant purple-blue gradient
  primary: {
    main: "#7E57C2", // Muted purple for standard use
    light: "#9575CD",
    dark: "#512DA8",
    gradient: "linear-gradient(45deg, #7e57c2 30%, #42a5f5 90%)",
    hoverGradient: "linear-gradient(45deg, #9575cd 30%, #64b5f6 90%)",
    contrastText: "#FFFFFF",
  },

  // Secondary: A punchy, energetic orange
  secondary: {
    main: "#FFA726",
    light: "#FFB74D",
    dark: "#FB8C00",
    contrastText: "#FFFFFF",
  },

  // Status colors with increased saturation
  success: {
    main: "#66BB6A",
    light: "#81C784",
    dark: "#4CAF50",
    contrastText: "#FFFFFF",
  },
  error: {
    main: "#EF5350",
    light: "#E57373",
    dark: "#D32F2F",
    contrastText: "#FFFFFF",
  },
  warning: {
    main: "#FFB74D",
    light: "#FFCA28",
    dark: "#FF9800",
    contrastText: "#FFFFFF",
  },
  info: {
    main: "#29B6F6",
    light: "#4FC3F7",
    dark: "#039BE5",
    contrastText: "#FFFFFF",
  },

  // Dark mode backgrounds
  dark: {
    background: {
      default: "#121212", // Deeper black for higher contrast
      paper: "#1E1E1E",
      card: "rgba(255, 255, 255, 0.05)",
    },
    text: {
      primary: "#E0E0E0",
      secondary: "#BDBDBD",
      disabled: "#757575",
    },
  },

  // Light mode backgrounds
  light: {
    background: {
      default: "#F5F5F5",
      paper: "#FFFFFF",
      card: "rgba(255, 255, 255, 0.9)",
    },
    text: {
      primary: "#212121",
      secondary: "#757575",
      disabled: "#BDBDBD",
    },
  },
};

const getTheme = (mode) =>
  createTheme({
    palette: {
      mode,
      primary: COLOR_PALETTE.primary,
      secondary: COLOR_PALETTE.secondary,
      success: COLOR_PALETTE.success,
      error: COLOR_PALETTE.error,
      warning: COLOR_PALETTE.warning,
      info: COLOR_PALETTE.info,
      background: {
        default:
          mode === "dark"
            ? COLOR_PALETTE.dark.background.default
            : COLOR_PALETTE.light.background.default,
        paper:
          mode === "dark"
            ? COLOR_PALETTE.dark.background.paper
            : COLOR_PALETTE.light.background.paper,
      },
      text: {
        primary:
          mode === "dark"
            ? COLOR_PALETTE.dark.text.primary
            : COLOR_PALETTE.light.text.primary,
        secondary:
          mode === "dark"
            ? COLOR_PALETTE.dark.text.secondary
            : COLOR_PALETTE.light.text.secondary,
        disabled:
          mode === "dark"
            ? COLOR_PALETTE.dark.text.disabled
            : COLOR_PALETTE.light.text.disabled,
      },
      divider:
        mode === "dark" ? "rgba(255, 255, 255, 0.12)" : "rgba(0, 0, 0, 0.12)",
    },
    typography: {
      fontFamily: `'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', 'Oxygen', 'Ubuntu', 'Cantarell', sans-serif`,
      h1: { fontWeight: 700, fontSize: "2.5rem", lineHeight: 1.2 },
      h2: { fontWeight: 600, fontSize: "2rem", lineHeight: 1.3 },
      h3: { fontWeight: 600, fontSize: "1.75rem", lineHeight: 1.3 },
      h4: { fontWeight: 600, fontSize: "1.5rem", lineHeight: 1.4 },
      h5: { fontWeight: 600, fontSize: "1.25rem", lineHeight: 1.4 },
      h6: { fontWeight: 600, fontSize: "1.125rem", lineHeight: 1.4 },
      body1: { fontSize: "1rem", lineHeight: 1.6 },
      body2: { fontSize: "0.875rem", lineHeight: 1.5 },
      button: { fontWeight: 600, textTransform: "none" },
    },
    shape: {
      borderRadius: 12,
    },
    spacing: 8,
    components: {
      MuiCssBaseline: {
        styleOverrides: {
          body: {
            scrollbarColor:
              mode === "dark" ? "#424242 transparent" : "#BDBDBD transparent",
            "&::-webkit-scrollbar, & *::-webkit-scrollbar": {
              width: 8,
              height: 8,
            },
            "&::-webkit-scrollbar-thumb, & *::-webkit-scrollbar-thumb": {
              borderRadius: 8,
              backgroundColor: mode === "dark" ? "#424242" : "#BDBDBD",
              minHeight: 24,
            },
            "&::-webkit-scrollbar-thumb:focus, & *::-webkit-scrollbar-thumb:focus":
              {
                backgroundColor: mode === "dark" ? "#616161" : "#9E9E9E",
              },
            "&::-webkit-scrollbar-thumb:active, & *::-webkit-scrollbar-thumb:active":
              {
                backgroundColor: mode === "dark" ? "#616161" : "#9E9E9E",
              },
            "&::-webkit-scrollbar-thumb:hover, & *::-webkit-scrollbar-thumb:hover":
              {
                backgroundColor: mode === "dark" ? "#616161" : "#9E9E9E",
              },
            "&::-webkit-scrollbar-corner, & *::-webkit-scrollbar-corner": {
              backgroundColor: "transparent",
            },
          },
        },
      },
      MuiPaper: {
        styleOverrides: {
          root: {
            backdropFilter: "blur(10px)",
            backgroundImage: "none",
            borderRadius: 16,
            ...(mode === "dark"
              ? {
                  backgroundColor: COLOR_PALETTE.dark.background.paper,
                  border: "1px solid rgba(255, 255, 255, 0.1)",
                }
              : {
                  backgroundColor: COLOR_PALETTE.light.background.paper,
                  border: "1px solid rgba(0, 0, 0, 0.05)",
                }),
          },
        },
        defaultProps: {
          elevation: 0,
        },
      },
      MuiCard: {
        styleOverrides: {
          root: {
            borderRadius: 16,
            transition: "box-shadow 0.3s ease-in-out",
            ...(mode === "dark"
              ? {
                  background: "rgba(255, 255, 255, 0.05)",
                  border: "1px solid rgba(255, 255, 255, 0.08)",
                }
              : {
                  background: "rgba(255, 255, 255, 0.6)",
                  border: "1px solid rgba(0, 0, 0, 0.04)",
                }),
          },
        },
      },
      MuiButton: {
        styleOverrides: {
          root: {
            borderRadius: 8,
            fontWeight: 600,
            padding: "10px 20px",
            textTransform: "none",
            transition: "all 0.2s ease-in-out",
            "&:hover": {
              transform: "translateY(-2px) scale(1.02)",
            },
          },
          contained: {
            boxShadow:
              "0 4px 10px rgba(0, 0, 0, 0.1), 0 1px 3px rgba(0, 0, 0, 0.08)",
            "&:hover": {
              boxShadow:
                "0 8px 20px rgba(0, 0, 0, 0.15), 0 3px 6px rgba(0, 0, 0, 0.12)",
            },
          },
          outlined: {
            border:
              mode === "dark"
                ? "1px solid rgba(255, 255, 255, 0.2)"
                : "1px solid rgba(0, 0, 0, 0.2)",
            "&:hover": {
              border:
                mode === "dark"
                  ? "1px solid rgba(255, 255, 255, 0.4)"
                  : "1px solid rgba(0, 0, 0, 0.4)",
            },
          },
        },
      },
      MuiAppBar: {
        styleOverrides: {
          root: {
            backdropFilter: "blur(10px)",
            backgroundColor:
              mode === "dark"
                ? "rgba(18, 18, 18, 0.8)"
                : "rgba(245, 245, 245, 0.8)",
            borderBottom: "1px solid rgba(0, 0, 0, 0.05)",
          },
        },
      },
      MuiDrawer: {
        styleOverrides: {
          paper: {
            backdropFilter: "blur(10px)",
            backgroundColor:
              mode === "dark"
                ? "rgba(18, 18, 18, 0.8)"
                : "rgba(245, 245, 245, 0.8)",
            borderRight: "1px solid rgba(0, 0, 0, 0.05)",
          },
        },
      },
      MuiTextField: {
        styleOverrides: {
          root: {
            "& .MuiOutlinedInput-root": {
              borderRadius: 12,
              transition: "all 0.2s ease-in-out",
              "& fieldset": {
                borderWidth: "1px",
                borderColor:
                  mode === "dark"
                    ? "rgba(255, 255, 255, 0.2)"
                    : "rgba(0, 0, 0, 0.1)",
                transition: "border-color 0.2s ease-in-out",
              },
              "&:hover fieldset": {
                borderColor:
                  mode === "dark"
                    ? "rgba(255, 255, 255, 0.4)"
                    : "rgba(0, 0, 0, 0.2)",
              },
              "&.Mui-focused fieldset": {
                borderColor: COLOR_PALETTE.primary.main,
                borderWidth: "2px",
              },
            },
          },
        },
      },
      MuiTableContainer: {
        styleOverrides: {
          root: {
            borderRadius: 12,
            overflowX: "auto",
            "&::-webkit-scrollbar, & *::-webkit-scrollbar": {
              height: 8,
            },
          },
        },
      },
      MuiTableHead: {
        styleOverrides: {
          root: {
            background: mode === "dark" ? "#1e1e1e" : "#FFFFFF",
            "& .MuiTableCell-root": {
              fontWeight: 600,
              color: mode === "dark" ? "#E0E0E0" : "#212121",
              borderBottom: "1px solid rgba(0, 0, 0, 0.1)",
            },
          },
        },
      },
      MuiTableBody: {
        styleOverrides: {
          root: {
            "& .MuiTableCell-root": {
              borderBottom: "1px solid rgba(0, 0, 0, 0.05)",
            },
          },
        },
      },
    },
    shadows:
      mode === "dark"
        ? [
            "none",
            "0px 4px 8px rgba(0, 0, 0, 0.2)",
            "0px 6px 12px rgba(0, 0, 0, 0.3)",
            "0px 8px 16px rgba(0, 0, 0, 0.4)",
            ...Array(21).fill("0px 10px 20px rgba(0, 0, 0, 0.5)"),
          ]
        : [
            "none",
            "0px 2px 4px rgba(0, 0, 0, 0.05)",
            "0px 4px 8px rgba(0, 0, 0, 0.05)",
            "0px 6px 12px rgba(0, 0, 0, 0.05)",
            "0px 8px 16px rgba(0, 0, 0, 0.05)",
            ...Array(20).fill("0px 10px 20px rgba(0, 0, 0, 0.1)"),
          ],
  });

export default getTheme;
