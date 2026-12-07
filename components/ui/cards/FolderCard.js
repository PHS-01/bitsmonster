"use client";

import SurfaceCard from "@/components/ui/surfaces/SurfaceCard";
import { Box, Tab, Tabs, Typography } from "@mui/material";
import { useState } from "react";

export default function FolderCard({
  tabs = [],
  value,
  onChange,
  disabled = false,
  title,
  subtitle,
  icon,
  animate = true,
  children,
  sx = [],
}) {
  const [history, setHistory] = useState({ current: value, prev: value });

  if (history.current !== value) {
    setHistory({ current: value, prev: history.current });
  }

  const hasTabs = tabs.length > 0;
  const activeTab = tabs.find((tab) => tab.value === value) || tabs[0];
  const currentIndex = tabs.findIndex((tab) => tab.value === value);
  const prevIndex = tabs.findIndex((tab) => tab.value === history.prev);

  const shouldAnimate = animate && history.prev !== history.current;
  const isBackward = prevIndex !== -1 && currentIndex < prevIndex;

  const resolvedIcon = icon ?? activeTab?.headerIcon ?? activeTab?.icon;
  const resolvedTitle = title ?? activeTab?.title;
  const resolvedSubtitle = subtitle ?? activeTab?.subtitle;
  const hasHeader = Boolean(resolvedIcon || resolvedTitle || resolvedSubtitle);

  function handleTabChange(_event, nextValue) {
    if (!nextValue || nextValue === value) return;
    onChange?.(nextValue);
  }

  return (
    <Box
      className="folder-card"
      sx={[
        {
          position: "relative",
          zIndex: 1,
          maxWidth: 480,
          mx: "auto",
        },
        ...(Array.isArray(sx) ? sx : sx ? [sx] : []),
      ]}
    >
      {hasTabs && (
        <Tabs
          className="folder-tabs"
          value={value}
          onChange={handleTabChange}
          sx={{
            minHeight: 48,
            "& .MuiTabs-flexContainer": {
              gap: 0.75,
            },
            "& .MuiTabs-indicator": {
              height: 3,
              borderTopLeftRadius: (theme) =>
                theme.shape.borderRadius > 0 ? 3 : 0,
              borderTopRightRadius: (theme) =>
                theme.shape.borderRadius > 0 ? 3 : 0,
              zIndex: 3,
            },
          }}
        >
          {tabs.map((tab) => (
            <Tab
              key={tab.value}
              className="folder-tab"
              value={tab.value}
              label={tab.label}
              icon={tab.icon}
              iconPosition={tab.icon ? "start" : undefined}
              disabled={disabled || tab.disabled}
              sx={{
                flex: 1,
                minHeight: 48,
                borderTopLeftRadius: (theme) => theme.shape.borderRadius,
                borderTopRightRadius: (theme) => theme.shape.borderRadius,
                border: "1px solid",
                borderColor: "divider",
                borderBottom: "none",
                bgcolor: "action.hover",
                color: "text.secondary",
                fontWeight: 600,
                textTransform: "none",
                fontSize: "0.95rem",
                transition: "background-color 0.2s ease, color 0.2s ease",
                "&:hover": {
                  bgcolor: "action.selected",
                  color: "text.primary",
                },
                "&.Mui-selected": {
                  bgcolor: "background.paper",
                  color: "primary.main",
                  fontWeight: 700,
                  position: "relative",
                  zIndex: 2,
                },
              }}
            />
          ))}
        </Tabs>
      )}

      <SurfaceCard
        className={`folder-card__panel ${hasTabs ? "folder-card__panel--tabbed" : ""}`.trim()}
        sx={{
          position: "relative",
          zIndex: 1,
          mt: hasTabs ? "-1px" : 0,
          p: { xs: 3, sm: 4.5 },
          borderRadius: (theme) =>
            hasTabs
              ? `0 0 ${theme.shape.borderRadius}px ${theme.shape.borderRadius}px`
              : `${theme.shape.borderRadius}px`,
          overflow: "hidden",
        }}
      >
        <Box
          key={value}
          sx={{
            ...(shouldAnimate && {
              transformOrigin: "left center",
              animation: `${isBackward ? "folderPageBackward" : "folderPageForward"} 0.38s cubic-bezier(0.22, 1, 0.36, 1)`,
            }),
            "@keyframes folderPageForward": {
              "0%": {
                opacity: 0,
                transform:
                  "perspective(1000px) rotateY(22deg) translateX(14px)",
              },
              "100%": {
                opacity: 1,
                transform: "perspective(1000px) rotateY(0deg) translateX(0)",
              },
            },
            "@keyframes folderPageBackward": {
              "0%": {
                opacity: 0,
                transform:
                  "perspective(1000px) rotateY(-22deg) translateX(-14px)",
              },
              "100%": {
                opacity: 1,
                transform: "perspective(1000px) rotateY(0deg) translateX(0)",
              },
            },
          }}
        >
          {hasHeader && (
            <Box
              sx={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                textAlign: "center",
                mb: 3,
                gap: 1.25,
              }}
            >
              {resolvedIcon && (
                <Box
                  className="folder-card__badge"
                  sx={{
                    width: 52,
                    height: 52,
                    borderRadius: "50%",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    color: "text.primary",
                    border: "1px solid",
                    borderColor: "divider",
                  }}
                >
                  {resolvedIcon}
                </Box>
              )}

              {resolvedTitle && (
                <Typography variant="h5" sx={{ fontWeight: 700 }}>
                  {resolvedTitle}
                </Typography>
              )}

              {resolvedSubtitle && (
                <Typography variant="body2" sx={{ color: "text.secondary" }}>
                  {resolvedSubtitle}
                </Typography>
              )}
            </Box>
          )}

          {children}
        </Box>
      </SurfaceCard>
    </Box>
  );
}
