"use client";

import UserNav from "@/components/auth/UserNav";
import DbStatusIndicator from "@/components/db/DbStatusIndicator";
import NavLink from "@/components/ui/navigation/NavLink";
import ThemeSelector from "@/components/theme/ThemeSelector";
import AnimatedIconButton from "@/components/ui/buttons/AnimatedIconButton";
import BrandLogo from "@/components/ui/display/BrandLogo";
import SideDrawer from "@/components/ui/overlays/SideDrawer";
import TopBar from "@/components/ui/navigation/TopBar";
import MenuIcon from "@mui/icons-material/Menu";
import { Box } from "@mui/material";
import { usePathname } from "next/navigation";
import { useState } from "react";

const NAV_ITEMS = [
  { label: "Início", href: "/" },
  { label: "Monstros", href: "/monsters" },
  { label: "Arena", href: "/battle" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  const navItemsWithState = NAV_ITEMS.map((item) => ({
    ...item,
    active:
      item.href === "/"
        ? pathname === "/"
        : pathname === item.href || pathname.startsWith(`${item.href}/`),
  }));

  return (
    <>
      <TopBar
        left={
          <>
            <AnimatedIconButton
              onClick={() => setMobileOpen(true)}
              rotate={false}
              aria-label="Abrir menu de navegação"
              sx={{ display: { xs: "inline-flex", md: "none" } }}
            >
              <MenuIcon />
            </AnimatedIconButton>

            <BrandLogo sx={{ display: { xs: "none", sm: "inline-flex" } }} />

            <Box
              component="nav"
              sx={{
                display: { xs: "none", md: "flex" },
                alignItems: "center",
                gap: 1,
              }}
            >
              {NAV_ITEMS.map((item) => (
                <NavLink key={item.href} href={item.href}>
                  {item.label}
                </NavLink>
              ))}
            </Box>
          </>
        }
        right={
          <>
            <DbStatusIndicator />
            <ThemeSelector />
            <UserNav />
          </>
        }
      />

      <SideDrawer
        open={mobileOpen}
        onClose={() => setMobileOpen(false)}
        header={<BrandLogo onClick={() => setMobileOpen(false)} />}
        items={navItemsWithState}
        sx={{ display: { xs: "block", md: "none" } }}
      />
    </>
  );
}
