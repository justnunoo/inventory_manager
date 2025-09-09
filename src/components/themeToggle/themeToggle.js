"use client";

import { IconButton, Tooltip } from "@mui/material";
import { useThemeMode } from "@/theme/ThemeContext";
import LightModeIcon from "@mui/icons-material/LightMode";
import DarkModeIcon from "@mui/icons-material/DarkMode";

export default function ThemeToggle() {
  const { mode, toggleMode } = useThemeMode();

  return (
    <Tooltip title={`Switch to ${mode === "light" ? "dark" : "light"} mode`}>
      <IconButton onClick={toggleMode} color="inherit">
        {mode === "light" ? (
          <DarkModeIcon color="info" />
        ) : (
          <LightModeIcon color="secondary" />
        )}
      </IconButton>
    </Tooltip>
  );
}

// This component provides a button to toggle between light and dark themes.
