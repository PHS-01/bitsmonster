"use client";

import ExpandableButton from "@/components/ui/buttons/ExpandableButton";
import FormInput from "@/components/ui/inputs/FormInput";
import CheckIcon from "@mui/icons-material/Check";
import { Alert, Box, CircularProgress } from "@mui/material";
import { useState } from "react";

function buildInitialValues(fields, initialValues = {}) {
  return fields.reduce((acc, field) => {
    acc[field.name] = initialValues[field.name] ?? field.defaultValue ?? "";
    return acc;
  }, {});
}

export default function FormBuilder({
  fields = [],
  initialValues = {},
  onSubmit,
  onValuesChange,
  submitLabel = "Enviar",
  submitIcon = <CheckIcon />,
  submitColor = "primary",
  submitSize = "large",
  submitFullWidth = false,
  submitAlign = "flex-end",
  loading: externalLoading,
  error = "",
  success = "",
  footer = null,
  sx = [],
}) {
  const [values, setValues] = useState(() =>
    buildInitialValues(fields, initialValues),
  );
  const [fieldErrors, setFieldErrors] = useState({});
  const [internalLoading, setInternalLoading] = useState(false);

  const isLoading = externalLoading ?? internalLoading;

  const visibleFields = fields.filter((field) =>
    typeof field.hidden === "function" ? !field.hidden(values) : !field.hidden,
  );

  function handleFieldChange(name, nextValue) {
    const nextValues = { ...values, [name]: nextValue };
    setValues(nextValues);

    if (fieldErrors[name]) {
      setFieldErrors((prev) => ({ ...prev, [name]: "" }));
    }

    onValuesChange?.(nextValues);
  }

  async function handleSubmit(event) {
    event.preventDefault();

    const validationErrors = {};
    for (const field of visibleFields) {
      if (typeof field.validate === "function") {
        const message = field.validate(values[field.name], values);
        if (message) validationErrors[field.name] = message;
      }
    }

    if (Object.keys(validationErrors).length > 0) {
      setFieldErrors(validationErrors);
      return;
    }

    setFieldErrors({});
    setInternalLoading(true);
    try {
      await onSubmit?.(values);
    } finally {
      setInternalLoading(false);
    }
  }

  return (
    <Box
      component="form"
      onSubmit={handleSubmit}
      sx={[
        { display: "flex", flexDirection: "column", gap: 2.25 },
        ...(Array.isArray(sx) ? sx : sx ? [sx] : []),
      ]}
    >
      {error && <Alert severity="error">{error}</Alert>}
      {success && <Alert severity="success">{success}</Alert>}

      {visibleFields.map((field) => {
        const {
          name,
          validate: _validate,
          hidden: _hidden,
          defaultValue: _defaultValue,
          render,
          ...inputProps
        } = field;

        const fieldValue = values[name] ?? "";
        const fieldError = fieldErrors[name] || false;

        if (typeof render === "function") {
          return (
            <Box key={name}>
              {render({
                name,
                value: fieldValue,
                error: fieldError,
                disabled: isLoading || Boolean(field.disabled),
                onChange: (val) => handleFieldChange(name, val),
              })}
            </Box>
          );
        }

        return (
          <FormInput
            key={name}
            name={name}
            value={fieldValue}
            error={fieldError}
            disabled={isLoading || Boolean(field.disabled)}
            onChange={(e) => handleFieldChange(name, e.target.value)}
            {...inputProps}
          />
        );
      })}

      <ExpandableButton
        type="submit"
        label={submitLabel}
        color={submitColor}
        size={submitSize}
        fullWidth={submitFullWidth}
        disabled={isLoading}
        rotateIcon={!isLoading}
        sx={{
          mt: 0.5,
          alignSelf: submitFullWidth ? "stretch" : submitAlign,
        }}
      >
        {isLoading ? (
          <CircularProgress size={20} color="inherit" />
        ) : (
          submitIcon
        )}
      </ExpandableButton>

      {footer}
    </Box>
  );
}
