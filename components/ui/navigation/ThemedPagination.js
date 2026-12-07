"use client";

import AnimatedIconButton from "@/components/ui/buttons/AnimatedIconButton";
import ChevronLeftIcon from "@mui/icons-material/ChevronLeft";
import ChevronRightIcon from "@mui/icons-material/ChevronRight";
import FirstPageIcon from "@mui/icons-material/FirstPage";
import LastPageIcon from "@mui/icons-material/LastPage";
import { Box, Pagination, PaginationItem, Typography } from "@mui/material";

const NAV_BUTTONS = {
  first: { Icon: FirstPageIcon, label: "Primeira página" },
  previous: { Icon: ChevronLeftIcon, label: "Página anterior" },
  next: { Icon: ChevronRightIcon, label: "Próxima página" },
  last: { Icon: LastPageIcon, label: "Última página" },
};

export default function ThemedPagination({
  count,
  page,
  onChange,
  showSummary = true,
  sx = [],
  ...props
}) {
  if (count <= 1) return null;

  return (
    <Box
      sx={[
        {
          mt: 4,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 1.25,
        },
        ...(Array.isArray(sx) ? sx : sx ? [sx] : []),
      ]}
    >
      <Pagination
        count={count}
        page={page}
        onChange={onChange}
        color="primary"
        shape="rounded"
        showFirstButton
        showLastButton
        renderItem={(item) => {
          const nav = NAV_BUTTONS[item.type];

          if (nav) {
            const { Icon, label } = nav;
            return (
              <AnimatedIconButton
                tooltip={item.disabled ? "" : label}
                onClick={item.onClick}
                disabled={item.disabled}
                aria-label={label}
                sx={{ mx: { xs: 0.25, sm: 0.5 } }}
              >
                <Icon fontSize="small" />
              </AnimatedIconButton>
            );
          }

          return <PaginationItem {...item} />;
        }}
        sx={{
          "& .MuiPagination-ul": {
            gap: { xs: 0.5, sm: 0.75 },
          },
          "& .MuiPaginationItem-root": {
            m: 0,
          },
          "& .MuiPaginationItem-root:not(.MuiPaginationItem-ellipsis)": {
            minWidth: 40,
            height: 40,
            bgcolor: "background.paper",
            "&.Mui-selected": {
              bgcolor: "primary.main",
              color: "primary.contrastText",
              "&:hover": {
                bgcolor: "primary.dark",
              },
            },
          },
        }}
        {...props}
      />

      {showSummary && (
        <Typography variant="caption" sx={{ color: "text.secondary" }}>
          Página {page} de {count}
        </Typography>
      )}
    </Box>
  );
}
