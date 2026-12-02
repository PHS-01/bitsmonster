import AppShell from "@/components/layout/AppShell";
import ThemeBackground from "@/components/theme/ThemeBackground";
import ThemeRegistry from "@/components/theme/ThemeRegistry";

export const metadata = {
  title: {
    default: "BitsMonster",
    template: "%s | BitsMonster",
  },
  description: "Sistema automatizado de gerenciamento e batalha de monstros",
};

export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR" suppressHydrationWarning>
      <body>
        <ThemeRegistry>
          <ThemeBackground />
          <AppShell>{children}</AppShell>
        </ThemeRegistry>
      </body>
    </html>
  );
}
