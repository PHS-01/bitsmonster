"use client";

import ElementLoader from "@/components/ui/feedback/ElementLoader";
import EmptyState from "@/components/EmptyState";
import FilterGroup from "@/components/FilterGroup";
import MonsterCard from "@/components/MonsterCard";
import SearchBar from "@/components/SearchBar";
import ThemedPagination from "@/components/ThemedPagination";
import { ELEMENT_LIST, getElementConfig } from "@/lib/elements";
import AddIcon from "@mui/icons-material/Add";
import FilterListOffIcon from "@mui/icons-material/FilterListOff";
import { Alert, Box, Button, Grid, Typography } from "@mui/material";
import { useTheme } from "@mui/material/styles";
import Link from "next/link";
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
  emptyTitle,
  emptyDescription,
  createAction,
}) {
  const { monsters, error } = use(monstersPromise);
  const theme = useTheme();
  const isPixelated = theme.custom?.pixelated ?? false;
  const isColored = theme.custom?.coloredStats ?? true;
  const isLightPixel = isPixelated && theme.palette.mode === "light";

  const hasActiveFilters = Boolean(search.trim()) || selectedType !== "all";

  const filteredMonsters = useMemo(() => {
    const query = normalizeText(search.trim());

    return monsters.filter((monster) => {
      const type = String(monster.type || "normal").toLowerCase();
      if (selectedType !== "all" && type !== selectedType) return false;
      if (!query) return true;

      const creator = !monster.user_id
        ? "Sistema"
        : monster.profiles?.username || "Treinador";

      return normalizeText(
        [
          monster.name,
          monster.description,
          type,
          getElementConfig(type).label,
          creator,
        ]
          .filter(Boolean)
          .join(" "),
      ).includes(query);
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
            "& .MuiAlert-icon": { color: "text.primary" },
          }),
        }}
      >
        Não foi possível carregar os monstros: {error}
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
      ) : hasActiveFilters ? (
        <EmptyState
          title="Nenhum monstro encontrado"
          description="Tente outro termo ou limpe os filtros aplicados."
          action={
            <Button
              variant="outlined"
              startIcon={<FilterListOffIcon />}
              onClick={onResetFilters}
            >
              Limpar filtros
            </Button>
          }
        />
      ) : (
        <EmptyState
          title={emptyTitle}
          description={emptyDescription}
          action={createAction}
        />
      )}

      <ThemedPagination
        count={totalPages}
        page={currentPage}
        onChange={onPageChange}
      />
    </>
  );
}

export default function MonsterCatalog({
  monstersPromise,
  title = "Catálogo de Monstros",
  createHref = null,
  createLabel = "Novo monstro",
  emptyTitle = "Nenhum monstro cadastrado",
  emptyDescription = "Ainda não há criaturas disponíveis no catálogo.",
}) {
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

  const createAction = createHref ? (
    <Button
      component={Link}
      href={createHref}
      variant="contained"
      startIcon={<AddIcon />}
      sx={{ flexShrink: 0 }}
    >
      {createLabel}
    </Button>
  ) : null;

  return (
    <Box ref={topRef} sx={{ position: "relative", zIndex: 1 }}>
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
          {title}
        </Typography>

        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            gap: 1.5,
            width: { xs: "100%", sm: "auto" },
            justifyContent: { xs: "space-between", sm: "flex-end" },
          }}
        >
          <SearchBar
            value={search}
            onChange={(val) => {
              setSearch(val);
              setPage(1);
            }}
            placeholder="Buscar por nome, tipo..."
            tooltip="Pesquisar monstros"
          />
          {createAction}
        </Box>
      </Box>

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

      <Suspense fallback={<ElementLoader minHeight="42vh" />}>
        <MonsterListContent
          monstersPromise={monstersPromise}
          search={search}
          selectedType={selectedType}
          page={page}
          onPageChange={handlePageChange}
          onResetFilters={resetFilters}
          emptyTitle={emptyTitle}
          emptyDescription={emptyDescription}
          createAction={createAction}
        />
      </Suspense>
    </Box>
  );
}
