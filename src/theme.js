import { createTheme } from '@mui/material/styles'

// Primary & Secondary Brand Tokens
const brandColors = {
  primary: {
    main: '#6366f1', // Vibrant Indigo
    light: '#818cf8',
    dark: '#4f46e5',
    contrastText: '#ffffff',
  },
  secondary: {
    main: '#14b8a6', // Teal
    light: '#2dd4bf',
    dark: '#0d9488',
    contrastText: '#ffffff',
  },
  success: {
    main: '#10b981',
    light: '#34d399',
    dark: '#059669',
    contrastText: '#ffffff',
  },
  warning: {
    main: '#f59e0b',
    light: '#fbbf24',
    dark: '#d97706',
    contrastText: '#0f172a',
  },
  error: {
    main: '#ef4444',
    light: '#f87171',
    dark: '#dc2626',
    contrastText: '#ffffff',
  },
  info: {
    main: '#38bdf8',
    light: '#7dd3fc',
    dark: '#0284c7',
    contrastText: '#ffffff',
  },
}

const sharedTypography = {
  fontFamily: '"Plus Jakarta Sans", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
  h1: {
    fontWeight: 800,
    fontSize: '2rem',
    letterSpacing: '-0.025em',
    lineHeight: 1.2,
  },
  h2: {
    fontWeight: 700,
    fontSize: '1.5rem',
    letterSpacing: '-0.02em',
    lineHeight: 1.25,
  },
  h3: {
    fontWeight: 700,
    fontSize: '1.25rem',
    letterSpacing: '-0.015em',
    lineHeight: 1.3,
  },
  h4: {
    fontWeight: 600,
    fontSize: '1.125rem',
    letterSpacing: '-0.01em',
  },
  h5: {
    fontWeight: 600,
    fontSize: '1rem',
  },
  h6: {
    fontWeight: 600,
    fontSize: '0.875rem',
    letterSpacing: '0.01em',
  },
  subtitle1: {
    fontSize: '0.9375rem',
    lineHeight: 1.5,
  },
  subtitle2: {
    fontSize: '0.8125rem',
    fontWeight: 600,
  },
  body1: {
    fontSize: '0.875rem',
    lineHeight: 1.6,
  },
  body2: {
    fontSize: '0.8125rem',
    lineHeight: 1.55,
  },
  caption: {
    fontSize: '0.75rem',
    lineHeight: 1.4,
  },
  button: {
    fontWeight: 600,
    textTransform: 'none',
    letterSpacing: '0.01em',
  },
}

export const getTheme = (mode = 'dark') => {
  const isDark = mode === 'dark'

  return createTheme({
    palette: {
      mode,
      ...brandColors,
      background: isDark
        ? {
            default: '#0b0f19', // Base Canvas
            paper: '#131826',   // Surface / Card
            elevated: '#1a2238',// Elevated Overlay / Dialog
            subtle: '#101522',  // Inset / Well
          }
        : {
            default: '#f8fafc', // Light Base Canvas (slate-50)
            paper: '#ffffff',   // Light Surface Card
            elevated: '#f1f5f9',// Elevated Well (slate-100)
            subtle: '#f8fafc',  // Inset
          },
      text: isDark
        ? {
            primary: '#f8fafc',
            secondary: '#94a3b8',
            disabled: '#475569',
          }
        : {
            primary: '#0f172a', // Slate 900
            secondary: '#64748b', // Slate 500
            disabled: '#94a3b8',
          },
      divider: isDark ? 'rgba(255, 255, 255, 0.08)' : 'rgba(0, 0, 0, 0.08)',
      action: isDark
        ? {
            hover: 'rgba(255, 255, 255, 0.04)',
            selected: 'rgba(99, 102, 241, 0.12)',
            disabled: 'rgba(255, 255, 255, 0.2)',
            disabledBackground: 'rgba(255, 255, 255, 0.05)',
            focus: 'rgba(99, 102, 241, 0.2)',
          }
        : {
            hover: 'rgba(0, 0, 0, 0.04)',
            selected: 'rgba(99, 102, 241, 0.08)',
            disabled: 'rgba(0, 0, 0, 0.26)',
            disabledBackground: 'rgba(0, 0, 0, 0.04)',
            focus: 'rgba(99, 102, 241, 0.12)',
          },
    },
    typography: {
      ...sharedTypography,
      subtitle1: {
        ...sharedTypography.subtitle1,
        color: isDark ? '#94a3b8' : '#64748b',
      },
      subtitle2: {
        ...sharedTypography.subtitle2,
        color: isDark ? '#94a3b8' : '#64748b',
      },
      body1: {
        ...sharedTypography.body1,
        color: isDark ? '#cbd5e1' : '#334155',
      },
      body2: {
        ...sharedTypography.body2,
        color: isDark ? '#94a3b8' : '#64748b',
      },
      caption: {
        ...sharedTypography.caption,
        color: isDark ? '#64748b' : '#94a3b8',
      },
    },
    shape: {
      borderRadius: 14,
    },
    shadows: isDark
      ? [
          'none',
          '0 1px 2px 0 rgba(0, 0, 0, 0.4)',
          '0 4px 6px -1px rgba(0, 0, 0, 0.4), 0 2px 4px -1px rgba(0, 0, 0, 0.3)',
          '0 10px 15px -3px rgba(0, 0, 0, 0.4), 0 4px 6px -2px rgba(0, 0, 0, 0.3)',
          '0 20px 25px -5px rgba(0, 0, 0, 0.4), 0 10px 10px -5px rgba(0, 0, 0, 0.3)',
          '0 25px 50px -12px rgba(0, 0, 0, 0.5)',
          ...Array(19).fill('0 20px 25px -5px rgba(0, 0, 0, 0.4)'),
        ]
      : [
          'none',
          '0 1px 3px 0 rgba(0, 0, 0, 0.06), 0 1px 2px -1px rgba(0, 0, 0, 0.04)',
          '0 4px 6px -1px rgba(0, 0, 0, 0.07), 0 2px 4px -2px rgba(0, 0, 0, 0.05)',
          '0 10px 15px -3px rgba(0, 0, 0, 0.08), 0 4px 6px -4px rgba(0, 0, 0, 0.04)',
          '0 20px 25px -5px rgba(0, 0, 0, 0.08), 0 8px 10px -6px rgba(0, 0, 0, 0.04)',
          '0 25px 50px -12px rgba(0, 0, 0, 0.15)',
          ...Array(19).fill('0 20px 25px -5px rgba(0, 0, 0, 0.08)'),
        ],
    components: {
      MuiCssBaseline: {
        styleOverrides: {
          body: {
            backgroundColor: isDark ? '#0b0f19' : '#f8fafc',
            color: isDark ? '#f8fafc' : '#0f172a',
            scrollbarColor: isDark ? '#1e293b #0b0f19' : '#cbd5e1 #f8fafc',
            '&::-webkit-scrollbar': {
              width: '8px',
              height: '8px',
            },
            '&::-webkit-scrollbar-track': {
              background: isDark ? '#0b0f19' : '#f8fafc',
            },
            '&::-webkit-scrollbar-thumb': {
              background: isDark ? '#1e293b' : '#cbd5e1',
              borderRadius: '4px',
              '&:hover': {
                background: isDark ? '#334155' : '#94a3b8',
              },
            },
          },
        },
      },
      MuiCard: {
        styleOverrides: {
          root: {
            backgroundColor: isDark ? '#131826' : '#ffffff',
            backgroundImage: 'none',
            borderRadius: '16px',
            border: isDark ? '1px solid rgba(255, 255, 255, 0.08)' : '1px solid rgba(0, 0, 0, 0.08)',
            boxShadow: isDark
              ? '0 4px 20px -2px rgba(0, 0, 0, 0.35)'
              : '0 2px 12px -2px rgba(0, 0, 0, 0.06)',
            transition: 'border-color 0.2s ease, box-shadow 0.2s ease, background-color 0.2s ease',
            '&:hover': {
              borderColor: isDark ? 'rgba(255, 255, 255, 0.16)' : 'rgba(0, 0, 0, 0.16)',
            },
          },
        },
      },
      MuiPaper: {
        styleOverrides: {
          root: {
            backgroundColor: isDark ? '#131826' : '#ffffff',
            backgroundImage: 'none',
            border: isDark ? '1px solid rgba(255, 255, 255, 0.08)' : '1px solid rgba(0, 0, 0, 0.08)',
          },
          elevation1: {
            boxShadow: isDark ? '0 2px 8px rgba(0, 0, 0, 0.25)' : '0 2px 8px rgba(0, 0, 0, 0.05)',
          },
          elevation2: {
            boxShadow: isDark ? '0 4px 16px rgba(0, 0, 0, 0.35)' : '0 4px 16px rgba(0, 0, 0, 0.08)',
          },
        },
      },
      MuiButton: {
        styleOverrides: {
          root: {
            borderRadius: '10px',
            padding: '8px 18px',
            fontSize: '0.875rem',
            fontWeight: 600,
            boxShadow: 'none',
            transition: 'all 0.2s cubic-bezier(0.16, 1, 0.3, 1)',
            '&:hover': {
              boxShadow: 'none',
            },
          },
          containedPrimary: {
            background: 'linear-gradient(135deg, #6366f1 0%, #4f46e5 100%)',
            border: '1px solid rgba(255, 255, 255, 0.15)',
            color: '#ffffff',
            '&:hover': {
              background: 'linear-gradient(135deg, #818cf8 0%, #6366f1 100%)',
              boxShadow: '0 0 20px rgba(99, 102, 241, 0.35)',
            },
          },
          containedSecondary: {
            background: 'linear-gradient(135deg, #14b8a6 0%, #0d9488 100%)',
            border: '1px solid rgba(255, 255, 255, 0.15)',
            color: '#ffffff',
            '&:hover': {
              background: 'linear-gradient(135deg, #2dd4bf 0%, #14b8a6 100%)',
              boxShadow: '0 0 20px rgba(20, 184, 166, 0.35)',
            },
          },
          outlined: {
            borderColor: isDark ? 'rgba(255, 255, 255, 0.14)' : 'rgba(0, 0, 0, 0.14)',
            color: isDark ? '#e2e8f0' : '#1e293b',
            '&:hover': {
              borderColor: isDark ? 'rgba(255, 255, 255, 0.28)' : 'rgba(0, 0, 0, 0.28)',
              backgroundColor: isDark ? 'rgba(255, 255, 255, 0.04)' : 'rgba(0, 0, 0, 0.04)',
            },
          },
        },
      },
      MuiTableCell: {
        styleOverrides: {
          root: {
            borderBottom: isDark ? '1px solid rgba(255, 255, 255, 0.06)' : '1px solid rgba(0, 0, 0, 0.06)',
            padding: '14px 16px',
            color: isDark ? '#cbd5e1' : '#334155',
            fontSize: '0.875rem',
          },
          head: {
            backgroundColor: isDark ? '#0f1422' : '#f8fafc',
            color: isDark ? '#94a3b8' : '#64748b',
            fontWeight: 600,
            fontSize: '0.75rem',
            textTransform: 'uppercase',
            letterSpacing: '0.05em',
          },
        },
      },
      MuiTableRow: {
        styleOverrides: {
          root: {
            transition: 'background-color 0.15s ease',
            '&:hover': {
              backgroundColor: isDark ? 'rgba(255, 255, 255, 0.03) !important' : 'rgba(0, 0, 0, 0.02) !important',
            },
          },
        },
      },
      MuiChip: {
        styleOverrides: {
          root: {
            borderRadius: '8px',
            fontWeight: 600,
            fontSize: '0.75rem',
            height: '26px',
            border: '1px solid transparent',
          },
          filled: {
            backgroundColor: isDark ? 'rgba(255, 255, 255, 0.06)' : 'rgba(0, 0, 0, 0.06)',
          },
          outlined: {
            borderColor: isDark ? 'rgba(255, 255, 255, 0.14)' : 'rgba(0, 0, 0, 0.14)',
          },
        },
      },
      MuiDialog: {
        styleOverrides: {
          paper: {
            backgroundColor: isDark ? '#131826' : '#ffffff',
            backgroundImage: 'none',
            borderRadius: '18px',
            border: isDark ? '1px solid rgba(255, 255, 255, 0.1)' : '1px solid rgba(0, 0, 0, 0.08)',
            boxShadow: isDark
              ? '0 25px 50px -12px rgba(0, 0, 0, 0.65)'
              : '0 25px 50px -12px rgba(0, 0, 0, 0.15)',
          },
        },
      },
      MuiTooltip: {
        styleOverrides: {
          tooltip: {
            backgroundColor: isDark ? '#1e293b' : '#0f172a',
            color: '#f8fafc',
            border: isDark ? '1px solid rgba(255, 255, 255, 0.1)' : '1px solid rgba(0, 0, 0, 0.1)',
            borderRadius: '8px',
            fontSize: '0.75rem',
            fontWeight: 500,
            padding: '6px 10px',
          },
          arrow: {
            color: isDark ? '#1e293b' : '#0f172a',
          },
        },
      },
      MuiMenu: {
        styleOverrides: {
          paper: {
            backgroundColor: isDark ? '#161c2d' : '#ffffff',
            backgroundImage: 'none',
            borderRadius: '12px',
            border: isDark ? '1px solid rgba(255, 255, 255, 0.09)' : '1px solid rgba(0, 0, 0, 0.08)',
            boxShadow: isDark
              ? '0 12px 30px -4px rgba(0, 0, 0, 0.5)'
              : '0 12px 30px -4px rgba(0, 0, 0, 0.1)',
            padding: '4px',
          },
        },
      },
      MuiMenuItem: {
        styleOverrides: {
          root: {
            borderRadius: '8px',
            padding: '8px 12px',
            fontSize: '0.875rem',
            color: isDark ? '#cbd5e1' : '#334155',
            transition: 'all 0.15s ease',
            '&:hover': {
              backgroundColor: isDark ? 'rgba(255, 255, 255, 0.06)' : 'rgba(0, 0, 0, 0.04)',
              color: isDark ? '#f8fafc' : '#0f172a',
            },
            '&.Mui-selected': {
              backgroundColor: 'rgba(99, 102, 241, 0.12)',
              color: '#6366f1',
              '&:hover': {
                backgroundColor: 'rgba(99, 102, 241, 0.18)',
              },
            },
          },
        },
      },
      MuiDrawer: {
        styleOverrides: {
          paper: {
            backgroundColor: isDark ? '#0f1422' : '#ffffff',
            backgroundImage: 'none',
            borderRight: isDark ? '1px solid rgba(255, 255, 255, 0.07)' : '1px solid rgba(0, 0, 0, 0.07)',
            borderLeft: isDark ? '1px solid rgba(255, 255, 255, 0.07)' : '1px solid rgba(0, 0, 0, 0.07)',
          },
        },
      },
      MuiTextField: {
        defaultProps: {
          variant: 'outlined',
          size: 'small',
        },
      },
      MuiOutlinedInput: {
        styleOverrides: {
          root: {
            backgroundColor: isDark ? 'rgba(255, 255, 255, 0.02)' : 'rgba(0, 0, 0, 0.01)',
            borderRadius: '10px',
            '& .MuiOutlinedInput-notchedOutline': {
              borderColor: isDark ? 'rgba(255, 255, 255, 0.1)' : 'rgba(0, 0, 0, 0.12)',
              transition: 'border-color 0.2s ease',
            },
            '&:hover .MuiOutlinedInput-notchedOutline': {
              borderColor: isDark ? 'rgba(255, 255, 255, 0.22)' : 'rgba(0, 0, 0, 0.24)',
            },
            '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
              borderColor: '#6366f1',
              borderWidth: '1.5px',
            },
          },
          input: {
            color: isDark ? '#f8fafc' : '#0f172a',
            fontSize: '0.875rem',
            '&::placeholder': {
              color: isDark ? '#64748b' : '#94a3b8',
              opacity: 1,
            },
          },
        },
      },
      MuiSwitch: {
        styleOverrides: {
          root: {
            width: 42,
            height: 24,
            padding: 0,
            display: 'flex',
          },
          switchBase: {
            padding: 2,
            '&.Mui-checked': {
              transform: 'translateX(18px)',
              color: '#fff',
              '& + .MuiSwitch-track': {
                opacity: 1,
                backgroundColor: '#10b981',
              },
            },
          },
          thumb: {
            width: 20,
            height: 20,
            boxShadow: '0 2px 4px 0 rgba(0, 35, 11, 0.2)',
          },
          track: {
            borderRadius: 12,
            opacity: 1,
            backgroundColor: isDark ? 'rgba(255, 255, 255, 0.18)' : 'rgba(0, 0, 0, 0.22)',
            boxSizing: 'border-box',
          },
        },
      },
    },
  })
}

export const lightTheme = getTheme('light')
export const darkTheme = getTheme('dark')
export const theme = darkTheme
