import PageSection from "@/components/layout/PageSection";
import DeveloperCard from "@/components/ui/cards/DeveloperCard";
import HeroCard from "@/components/ui/cards/HeroCard";
import InfoCard from "@/components/ui/cards/InfoCard";
import TechCard from "@/components/ui/cards/TechCard";
import CodeIcon from "@mui/icons-material/Code";
import PaletteIcon from "@mui/icons-material/Palette";
import SchoolIcon from "@mui/icons-material/School";
import SecurityIcon from "@mui/icons-material/Security";
import StorageIcon from "@mui/icons-material/Storage";
import { Box } from "@mui/material";

const TECH_STACK = [
  {
    name: "Next.js",
    role: "Framework Full-Stack",
    description:
      "Arquitetura App Router com Server e Client Components, rotas dinâmicas e estados automáticos de carregamento.",
    icon: <CodeIcon />,
  },
  {
    name: "Material UI",
    role: "Design System",
    description:
      "Biblioteca de componentes responsivos integrada a um motor próprio de múltiplos temas com tipografia dinâmica.",
    icon: <PaletteIcon />,
  },
  {
    name: "Supabase",
    role: "Backend e Autenticação",
    description:
      "Autenticação de usuários, endpoints REST gerados automaticamente e políticas de segurança Row Level Security (RLS).",
    icon: <SecurityIcon />,
  },
  {
    name: "PostgreSQL",
    role: "Banco de Dados Relacional",
    description:
      "Armazenamento estruturado para perfis de treinadores, tipos elementais e atributos de combate RPG.",
    icon: <StorageIcon />,
  },
];

const DEVELOPERS = [
  {
    name: "Pedro Henrique da Silva",
    initials: "PH",
    bio: "Sou um inspirante a desenvolvedor Full-Stack, gamedev e desing grafico. Atualmente, sou estudante no curso de BSI.",
    github: "https://github.com/PHS-01",
  },
  {
    name: "Jezreel Asaias",
    initials: "JA",
    bio: "Transformando café em código e aprendendo algo novo todos os dias. Desenvolvedor em início de carreira.",
    github: "https://github.com/Jezreel-Asaias",
  },
];

export default function HomePage() {
  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: "column",
        gap: 6,
      }}
    >
      <PageSection>
        <HeroCard
          badge="BATALHA DE MONSTROS"
          title="Bem-vindo ao BitsMonster"
          subtitle="Crie suas próprias criaturas, e teste em batalhas na arena."
        />
      </PageSection>

      <PageSection
        title="Ferramentas e Tecnologias"
        subtitle="Stack utilizada para construir a aplicação da interface ao banco de dados/API."
      >
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: {
              xs: "1fr",
              sm: "repeat(2, 1fr)",
              md: "repeat(4, 1fr)",
            },
            gap: 2.5,
          }}
        >
          {TECH_STACK.map((tech) => (
            <TechCard key={tech.name} {...tech} />
          ))}
        </Box>
      </PageSection>

      <PageSection
        title="Desenvolvedores"
        subtitle="Conheça a equipe por trás do BitsMonster."
      >
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: { xs: "1fr", md: "repeat(2, 1fr)" },
            gap: 3,
          }}
        >
          {DEVELOPERS.map((dev) => (
            <DeveloperCard key={dev.name} {...dev} />
          ))}
        </Box>
      </PageSection>

      <PageSection>
        <InfoCard
          title="Projeto Acadêmico"
          description="O BitsMonster foi desenvolvido com fins acadêmicos para aplicar conceitos de programação web full-stack na prática — incluindo modelagem de banco de dados relacional, fluxos de autenticação, operações CRUD completas com regras de propriedade por usuário, design responsivo e lógica de combate por turnos."
          icon={<SchoolIcon sx={{ fontSize: 40 }} />}
        />
      </PageSection>
    </Box>
  );
}
