"use client";

import MonsterListContent from "@/components/monsters/MonsterListContent";
import ElementLoader from "@/components/ui/feedback/ElementLoader";
import FilterGroup from "@/components/ui/inputs/FilterGroup";
import SearchBar from "@/components/ui/inputs/SearchBar";
import { ELEMENT_LIST } from "@/lib/elements";
import { Box } from "@mui/material";
import { Suspense, useRef, useState } from "react";

const TYPE_OPTIONS = [
  { value: "all", label: "Todos" },
  ...ELEMENT_LIST.map(({ key, label, color, Icon }) => ({
    value: key,
    label,
    color,
    Icon,
  })),
];

export default function MonsterCatalog({
  monstersPromise,
  itemsPerPage = 8,
  emptyTitle,
  emptyDescription,
  emptyAction = null,
  showOwnerActions = false,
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

  return (
    <Box ref={topRef} sx={{ position: "relative", zIndex: 1 }}>
      <Box
        sx={{
          mb: 3,
          display: "flex",
          flexWrap: "wrap",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 2,
        }}
      >
        <FilterGroup
          options={TYPE_OPTIONS}
          value={selectedType}
          onChange={(val) => {
            setSelectedType(val);
            setPage(1);
          }}
        />

        <SearchBar
          value={search}
          onChange={(val) => {
            setSearch(val);
            setPage(1);
          }}
          placeholder="Buscar por nome, tipo..."
          tooltip="Pesquisar monstros"
          sx={{ ml: "auto" }}
        />
      </Box>

      <Suspense fallback={<ElementLoader minHeight="42vh" />}>
        <MonsterListContent
          monstersPromise={monstersPromise}
          search={search}
          selectedType={selectedType}
          page={page}
          itemsPerPage={itemsPerPage}
          onPageChange={handlePageChange}
          onResetFilters={resetFilters}
          emptyTitle={emptyTitle}
          emptyDescription={emptyDescription}
          emptyAction={emptyAction}
          showOwnerActions={showOwnerActions}
        />
      </Suspense>
    </Box>
  );
}