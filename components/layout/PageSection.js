import { Box, Typography } from "@mui/material";

export default function PageSection({
  title,
  subtitle,
  action,
  children,
  sx = {},
}) {
  const hasHeader = title || subtitle || action;

  return (
    <Box component="section" sx={sx}>
      {hasHeader && (
        <Box
          sx={{
            mb: 3,
            display: "flex",
            flexDirection: { xs: "column", sm: "row" },
            alignItems: { xs: "flex-start", sm: "flex-end" },
            justifyContent: "space-between",
            gap: 1.5,
          }}
        >
          <Box>
            {title && (
              <Typography
                variant="h4"
                gutterBottom={Boolean(subtitle)}
                sx={{ fontWeight: "bold" }}
              >
                {title}
              </Typography>
            )}
            {subtitle && (
              <Typography variant="body1" sx={{ color: "text.secondary" }}>
                {subtitle}
              </Typography>
            )}
          </Box>

          {action && <Box sx={{ flexShrink: 0 }}>{action}</Box>}
        </Box>
      )}

      {children}
    </Box>
  );
}
