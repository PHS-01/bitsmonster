"use client";

import ElementLoader from "@/components/ElementLoader";
import FilterGroup from "@/components/FilterGroup";
import MonsterCard from "@/components/MonsterCard";
import SearchBar from "@/components/SearchBar";
import { ELEMENT_LIST, getElementConfig } from "@/lib/elements";
import FilterListOffIcon from "@mui/icons-material/FilterListOff";
import {
  Alert,
  Box,
  Button,
  Grid,
  Pagination,
  Paper,
  Typography,
} from "@mui/material";
import { useTheme } from "@mui/material/styles";
import { Suspense, use, useMemo, useRef, useState } from "react";

const ITEMS_PER_PAGE = 8;

const TYPE_OPTIONS = [
  { value: "all", label: "Todos" },
  ...ELEMENT_LIST.map(({ key, label, color, Icon }) => ({
    value: key,
    label,
    color,
    Icon,
  })),
];

function normalizeText(value = "") {
  return String(value)
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
}

function MonsterListContent({
  monstersPromise,
  search,
  selectedType,
  page,
  onPageChange,
  onResetFilters,
}) {
  const { monsters, error } = use(monstersPromise);
  const theme = useTheme();

  const isPixelated = theme.custom?.pixelated ?? false;
  const isColored = theme.custom?.coloredStats ?? true;
  const isLightPixel = isPixelated && theme.palette.mode === "light";

  const filteredMonsters = useMemo(() => {
    const query = normalizeText(search.trim());

    return monsters.filter((monster) => {
      const type = String(monster.type || "normal").toLowerCase();
      if (selectedType !== "all" && type !== selectedType) return false;
      if (!query) return true;

      const creator = !monster.user_id
        ? "Sistema"
        : monster.profiles?.username || "Treinador";

      const haystack = normalizeText(
        [
          monster.name,
          monster.description,
          type,
          getElementConfig(type).label,
          creator,
        ]
          .filter(Boolean)
          .join(" "),
      );

      return haystack.includes(query);
    });
  }, [monsters, search, selectedType]);

  if (error) {
    return (
      <Alert
        severity="error"
        sx={{
          borderRadius: isPixelated ? 0 : undefined,
          ...(isPixelated && {
            border: "2px solid",
            borderColor: isLightPixel ? "text.primary" : "divider",
          }),
          ...(!isColored && {
            bgcolor: "background.paper",
            color: "text.primary",
            "& .MuiAlert-icon": {
              color: "text.primary",
            },
          }),
        }}
      >
        Não foi possível carregar o catálogo de monstros: {error}
      </Alert>
    );
  }

  const totalPages = Math.max(
    1,
    Math.ceil(filteredMonsters.length / ITEMS_PER_PAGE),
  );
  const currentPage = Math.min(page, totalPages);
  const visibleMonsters = filteredMonsters.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE,
  );

  const pixelShadow = isLightPixel
    ? `2px 2px 0px ${theme.palette.text.primary}`
    : "2px 2px 0px #040804";

  return (
    <>
      <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
        {filteredMonsters.length}{" "}
        {filteredMonsters.length === 1
          ? "criatura encontrada"
          : "criaturas encontradas"}
      </Typography>

      {visibleMonsters.length > 0 ? (
        <Grid container spacing={2.5}>
          {visibleMonsters.map((monster) => (
            <Grid key={monster.id} size={{ xs: 12, sm: 6, md: 4, lg: 3 }}>
              <MonsterCard monster={monster} />
            </Grid>
          ))}
        </Grid>
      ) : (
        <Paper
          elevation={0}
          sx={{
            p: { xs: 4, sm: 6 },
            textAlign: "center",
            bgcolor: "background.paper",
            border: isPixelated ? "2px dashed" : "1px dashed",
            borderColor: isLightPixel ? "text.primary" : "divider",
            borderRadius: isPixelated ? 0 : 3,
          }}
        >
          <Typography variant="h6" fontWeight={700} gutterBottom>
            Nenhum monstro encontrado
          </Typography>
          <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
            Tente outro termo ou limpe os filtros aplicados.
          </Typography>
          <Button
            variant="outlined"
            startIcon={<FilterListOffIcon />}
            onClick={onResetFilters}
          >
            Limpar filtros
          </Button>
        </Paper>
      )}

      {totalPages > 1 && (
        <Box
          sx={{
            mt: 4,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 1,
          }}
        >
          <Pagination
            count={totalPages}
            page={currentPage}
            onChange={onPageChange}
            color="primary"
            shape="rounded"
            showFirstButton
            showLastButton
            sx={{
              "& .MuiPaginationItem-root": {
                bgcolor: "background.paper",
                ...(isPixelated && {
                  borderRadius: 0,
                  border: "2px solid",
                  borderColor: isLightPixel ? "text.primary" : "divider",
                  boxShadow: pixelShadow,
                }),
                "&.Mui-selected": {
                  bgcolor: "primary.main",
                  color: "primary.contrastText",
                  borderColor: isLightPixel ? "text.primary" : "primary.main",
                  "&:hover": {
                    bgcolor: "primary.dark",
                  },
                },
              },
            }}
          />
          <Typography variant="caption" color="text.secondary">
            Página {currentPage} de {totalPages}
          </Typography>
        </Box>
      )}
    </>
  );
}

export default function MonsterCatalog({ monstersPromise }) {
  const [search, setSearch] = useState("");
  const [selectedType, setSelectedType] = useState("all");
  const [page, setPage] = useState(1);
  const topRef = useRef(null);

  function handlePageChange(_event, nextPage) {
    setPage(nextPage);
    topRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  function resetFilters() {
    setSearch("");
    setSelectedType("all");
    setPage(1);
  }

  return (
    <Box ref={topRef} sx={{ position: "relative", zIndex: 1 }}>
      {/* Cabeçalho e barra de pesquisa carregam imediatamente */}
      <Box
        sx={{
          display: "flex",
          flexWrap: "wrap",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 2,
          mb: 2.5,
        }}
      >
        <Typography variant="h4" fontWeight={800}>
          Catálogo de Monstros
        </Typography>

        <SearchBar
          value={search}
          onChange={(val) => {
            setSearch(val);
            setPage(1);
          }}
          placeholder="Buscar por nome, tipo, criador..."
          tooltip="Pesquisar monstros"
        />
      </Box>

      {/* Filtros elementais carregam imediatamente */}
      <Box sx={{ mb: 3 }}>
        <FilterGroup
          options={TYPE_OPTIONS}
          value={selectedType}
          onChange={(val) => {
            setSelectedType(val);
            setPage(1);
          }}
        />
      </Box>

      {/* Apenas o corpo da lista suspende e exibe o ElementLoader */}
      <Suspense fallback={<ElementLoader minHeight="42vh" />}>
        <MonsterListContent
          monstersPromise={monstersPromise}
          search={search}
          selectedType={selectedType}
          page={page}
          onPageChange={handlePageChange}
          onResetFilters={resetFilters}
        />
      </Suspense>
    </Box>
  );
}
