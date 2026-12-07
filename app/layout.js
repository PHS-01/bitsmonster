import AppShell from "@/components/layout/AppShell";
import ThemeBackground from "@/components/theme/ThemeBackground";
import ThemeRegistry from "@/components/theme/ThemeRegistry";
import { THEMES } from "@/lib/theme";
import { cookies } from "next/headers";

export const metadata = {
  title: {
    default: "BitsMonster",
    template: "%s | BitsMonster",
  },
  description: "Sistema automatizado de gerenciamento e batalha de monstros",
};

export default async function RootLayout({ children }) {
  const cookieStore = await cookies();
  const savedTheme = cookieStore.get("bitsmonster-theme")?.value;
  const initialTheme = savedTheme && THEMES[savedTheme] ? savedTheme : "dark";

  return (
    <html lang="pt-BR" suppressHydrationWarning>
      <body>
        <ThemeRegistry initialTheme={initialTheme}>
          <ThemeBackground />
          <AppShell>{children}</AppShell>
        </ThemeRegistry>
      </body>
    </html>
  );
}
