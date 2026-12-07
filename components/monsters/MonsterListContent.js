"use client";

import ExpandableButton from "@/components/ui/buttons/ExpandableButton";
import MonsterCard from "@/components/ui/cards/MonsterCard";
import EmptyState from "@/components/ui/feedback/EmptyState";
import ThemedPagination from "@/components/ui/navigation/ThemedPagination";
import { getElementConfig } from "@/lib/elements";
import FilterListOffIcon from "@mui/icons-material/FilterListOff";
import { Alert, Grid, Typography } from "@mui/material";
import { use, useMemo } from "react";

function normalizeText(value = "") {
  return String(value)
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
}

export default function MonsterListContent({
  monstersPromise,
  search = "",
  selectedType = "all",
  page = 1,
  itemsPerPage = 8,
  onPageChange,
  onResetFilters,
  emptyTitle = "Nenhum monstro cadastrado",
  emptyDescription = "Ainda não há criaturas disponíveis no catálogo.",
  emptyAction = null,
  showOwnerActions = false,
}) {
  const { monsters, error } = use(monstersPromise);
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
      <Alert severity="error">
        Não foi possível carregar os monstros: {error}
      </Alert>
    );
  }

  const totalPages = Math.max(
    1,
    Math.ceil(filteredMonsters.length / itemsPerPage),
  );
  const currentPage = Math.min(page, totalPages);
  const visibleMonsters = filteredMonsters.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage,
  );

  return (
    <>
      <Typography variant="body2" sx={{ mb: 2, color: "text.secondary" }}>
        {filteredMonsters.length}{" "}
        {filteredMonsters.length === 1
          ? "criatura encontrada"
          : "criaturas encontradas"}
      </Typography>

      {visibleMonsters.length > 0 ? (
        <Grid container spacing={2.5}>
          {visibleMonsters.map((monster) => (
            <Grid key={monster.id} size={{ xs: 12, sm: 6, md: 4, lg: 3 }}>
              <MonsterCard
                monster={monster}
                showOwnerActions={showOwnerActions}
              />
            </Grid>
          ))}
        </Grid>
      ) : hasActiveFilters ? (
        <EmptyState
          title="Nenhum monstro encontrado"
          description="Tente outro termo ou limpe os filtros aplicados."
          action={
            onResetFilters && (
              <ExpandableButton label="Limpar filtros" onClick={onResetFilters}>
                <FilterListOffIcon fontSize="small" />
              </ExpandableButton>
            )
          }
        />
      ) : (
        <EmptyState
          title={emptyTitle}
          description={emptyDescription}
          action={emptyAction}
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
