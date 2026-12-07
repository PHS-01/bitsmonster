import { Avatar } from "@mui/material";

function getInitials(name) {
  if (!name) return "?";
  const parts = name.trim().split(/\s+/);
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

export default function UserAvatar({
  src,
  name = "",
  initials,
  size = 40,
  className = "",
  sx = [],
  ...props
}) {
  const fallbackText = initials || getInitials(name);

  return (
    <Avatar
      src={src || undefined}
      alt={name || fallbackText}
      className={`user-avatar ${className}`.trim()}
      sx={[
        {
          width: size,
          height: size,
          bgcolor: "primary.main",
          color: "primary.contrastText",
          fontWeight: 700,
          fontSize: Math.round(size * 0.32),
          flexShrink: 0,
        },
        ...(Array.isArray(sx) ? sx : sx ? [sx] : []),
      ]}
      {...props}
    >
      {fallbackText}
    </Avatar>
  );
}
