import Footer from "@/components/Footer";
import Navbar from "@/components/layout/Navbar";
import ThemeBackground from "@/components/theme/ThemeBackground";
import ThemeRegistry from "@/components/theme/ThemeRegistry";
import { Box, Container } from "@mui/material";

export const metadata = {
  title: "BitsMonster",
  description: "Sistema automatizado de gerenciamento e batalha de monstros",
};

export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR">
      <body>
        <ThemeRegistry>
          <ThemeBackground />
          <Box
            sx={{
              position: "relative",
              zIndex: 1,
              minHeight: "100vh",
              display: "flex",
              flexDirection: "column",
            }}
          >
            <Navbar />
            <Container component="main" maxWidth="lg" sx={{ py: 4, flex: 1 }}>
              {children}
            </Container>
            <Footer />
          </Box>
        </ThemeRegistry>
      </body>
    </html>
  );
}
