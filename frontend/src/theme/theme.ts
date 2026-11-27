
import { createTheme } from "@mui/material/styles";

const colors = {
  primary: "#67000A",
  secondary: "#B7A284",

  background: "#FFFFFF",
  text: "#393433",
  textSecondary: "#77706E",
  border: "#DFBFBC",

  hover: "#F8F3F2",
  selected: "#F3E8E6",
};

const theme = createTheme({
  palette: {
    primary: {
      main: colors.primary,
      dark: "#4A0007",
      light: "#8A333B",
      contrastText: "#FFFFFF",
    },

    secondary: {
      main: colors.secondary,
      dark: "#9D886C",
      light: "#D0C1AA",
      contrastText: "#393433",
    },

    background: {
      default: "#FCFAF9",
      paper: colors.background,
    },

    text: {
      primary: colors.text,
      secondary: colors.textSecondary,
    },

    divider: colors.border,

    action: {
      hover: colors.hover,
      selected: colors.selected,
      hoverOpacity: 1,
      selectedOpacity: 1,
    },
  },

  components: {
    MuiListItemButton: {
    styleOverrides: {
      root: {
        color: colors.text,
        textDecoration: "none",
        transition: "background-color 0.18s ease",

        "&:hover": {
          backgroundColor: colors.hover,
          color: colors.text,
          textDecoration: "none",
        },

        "&:hover .MuiListItemText-primary": {
          color: colors.text,
        },

        "&:hover .MuiListItemIcon-root": {
          color: colors.textSecondary,
        },

        "&.Mui-selected": {
          backgroundColor: colors.selected,
          color: colors.text,
        },

        "&.Mui-selected:hover": {
          backgroundColor: colors.selected,
          color: colors.text,
        },
      },
    },
  },

    MuiMenuItem: {
      styleOverrides: {
        root: {
          "&:hover": {
            backgroundColor: colors.hover,
          },

          "&.Mui-selected": {
            backgroundColor: colors.selected,
          },

          "&.Mui-selected:hover": {
            backgroundColor: colors.selected,
          },
        },
      },
    },

    MuiIconButton: {
      styleOverrides: {
        root: {
          "&:hover": {
            backgroundColor: colors.hover,
          },
        },
      },
    },

    MuiTableBody: {
      styleOverrides: {
        root: {
          "& .MuiTableRow-root:hover": {
            backgroundColor: colors.secondary,
          },

          "& .MuiTableRow-root.Mui-selected": {
            backgroundColor: colors.secondary,
          },

          "& .MuiTableRow-root.Mui-selected:hover": {
            backgroundColor: colors.secondary,
          },
        },
      },
    },

    MuiOutlinedInput: {
      styleOverrides: {
        root: {
          "&.Mui-focused fieldset": {
            borderColor: "#ff5722",
          },
        },
      },
    },

    MuiTextField: {
      styleOverrides: {
        root: {
          "& input:-webkit-autofill": {
            WebkitBoxShadow: "0 0 0 1000px #ffffff inset",
            WebkitTextFillColor: "#000000",
          },
        },
      },
    },

    MuiButton: {
      styleOverrides: {
        root: {
          textTransform: "none",
          borderRadius: "9px",
        },
      },
    },
  },
});

export default theme;
