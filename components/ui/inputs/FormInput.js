"use client";

import KeyboardCapslockIcon from "@mui/icons-material/KeyboardCapslock";
import Visibility from "@mui/icons-material/Visibility";
import VisibilityOff from "@mui/icons-material/VisibilityOff";
import { Box, IconButton, InputAdornment, TextField } from "@mui/material";
import { useState } from "react";

export default function FormInput({
  label,
  name,
  type = "text",
  value,
  onChange,
  error = false,
  helperText,
  required = false,
  disabled = false,
  startAdornment,
  endAdornment,
  showCapsLockWarning = true,
  slotProps = {},
  sx = {},
  ...props
}) {
  const [showPassword, setShowPassword] = useState(false);
  const [capsLockOn, setCapsLockOn] = useState(false);

  const isPassword = type === "password";
  const resolvedType = isPassword && showPassword ? "text" : type;

  const hasError = Boolean(error);
  const errorMessage = typeof error === "string" ? error : "";
  const primaryMessage = errorMessage || helperText;
  const displayCapsLock = isPassword && showCapsLockWarning && capsLockOn;

  function handleCapsLock(event) {
    if (!isPassword || !showCapsLockWarning) return;
    if (typeof event.getModifierState === "function") {
      setCapsLockOn(event.getModifierState("CapsLock"));
    }
  }

  const resolvedHelperText =
    primaryMessage || displayCapsLock ? (
      <Box
        component="span"
        sx={{ display: "flex", flexDirection: "column", gap: 0.25 }}
      >
        {primaryMessage && <Box component="span">{primaryMessage}</Box>}
        {displayCapsLock && (
          <Box
            component="span"
            className="caps-lock-warning"
            sx={{
              display: "inline-flex",
              alignItems: "center",
              gap: 0.5,
              color: "warning.main",
              fontWeight: 600,
            }}
          >
            <KeyboardCapslockIcon sx={{ fontSize: 16 }} />
            Caps Lock ativado
          </Box>
        )}
      </Box>
    ) : undefined;

  const resolvedEndAdornment = isPassword ? (
    <InputAdornment position="end">
      <IconButton
        onClick={() => setShowPassword((prev) => !prev)}
        onMouseDown={(e) => e.preventDefault()}
        edge="end"
        disabled={disabled}
        aria-label={showPassword ? "Ocultar senha" : "Mostrar senha"}
        sx={{
          color: showPassword ? "primary.main" : "text.disabled",
          transition: "color 0.2s ease, transform 0.2s ease",
          "&:hover": {
            color: showPassword ? "primary.dark" : "text.secondary",
            transform: "scale(1.08)",
          },
        }}
      >
        {showPassword ? <Visibility /> : <VisibilityOff />}
      </IconButton>
    </InputAdornment>
  ) : (
    endAdornment
  );

  return (
    <TextField
      fullWidth
      name={name}
      label={label}
      type={resolvedType}
      value={value}
      onChange={onChange}
      required={required}
      disabled={disabled}
      error={hasError}
      helperText={resolvedHelperText}
      onKeyDown={(e) => {
        handleCapsLock(e);
        props.onKeyDown?.(e);
      }}
      onKeyUp={(e) => {
        handleCapsLock(e);
        props.onKeyUp?.(e);
      }}
      onClick={(e) => {
        handleCapsLock(e);
        props.onClick?.(e);
      }}
      onBlur={(e) => {
        if (isPassword) setCapsLockOn(false);
        props.onBlur?.(e);
      }}
      slotProps={{
        ...slotProps,
        input: {
          ...(startAdornment && {
            startAdornment: (
              <InputAdornment position="start">{startAdornment}</InputAdornment>
            ),
          }),
          ...(resolvedEndAdornment && { endAdornment: resolvedEndAdornment }),
          ...slotProps.input,
        },
      }}
      sx={sx}
      {...props}
    />
  );
}
