"use client";

import BattleLogPanel from "@/components/monsters/BattleLogPanel";
import BattleResultBanner from "@/components/monsters/BattleResultBanner";
import ExpandableButton from "@/components/ui/buttons/ExpandableButton";
import BattleMonsterCard from "@/components/ui/cards/BattleMonsterCard";
import BattleMonsterPlaceholder from "@/components/ui/cards/BattleMonsterPlaceholder";
import ElementChip from "@/components/ui/display/ElementChip";
import { useBattlePlayback } from "@/hooks/useBattlePlayback";
import { getBattleMaxHp, pickRandomMonster } from "@/lib/battle";
import AddIcon from "@mui/icons-material/Add";
import CasinoIcon from "@mui/icons-material/Casino";
import FastForwardIcon from "@mui/icons-material/FastForward";
import FlashOnIcon from "@mui/icons-material/FlashOn";
import {
  Autocomplete,
  Box,
  Button,
  Chip,
  Paper,
  Stack,
  TextField,
  Typography,
} from "@mui/material";
import { useCallback, useEffect, useRef, useState } from "react";

const ROLL_DURATION_MS = 900;
const ROLL_TICK_MS = 85;

export default function BattleArena({
  allMonsters = [],
  myMonsters = [],
  userId = null,
}) {
  const isLoggedIn = Boolean(userId);
  const rollTimersRef = useRef([]);

  const [playerMonster, setPlayerMonster] = useState(null);
  const [enemyMonster, setEnemyMonster] = useState(null);
  const [isRollingPlayer, setIsRollingPlayer] = useState(!isLoggedIn);
  const [isRollingEnemy, setIsRollingEnemy] = useState(true);
  const [rollingPlayerName, setRollingPlayerName] = useState("");
  const [rollingEnemyName, setRollingEnemyName] = useState("");

  const {
    battleStatus,
    playerHp,
    enemyHp,
    playerAnim,
    enemyAnim,
    playerFloat,
    enemyFloat,
    currentTurn,
    battleLog,
    winnerSide,
    startBattle,
    skipAnimation,
    resetBattle,
  } = useBattlePlayback(playerMonster, enemyMonster);

  const clearRollTimers = useCallback(() => {
    rollTimersRef.current.forEach((clearFn) => clearFn());
    rollTimersRef.current = [];
  }, []);

  const animateRoll = useCallback(
    (side, chosenMonster) => {
      const setRolling =
        side === "player" ? setIsRollingPlayer : setIsRollingEnemy;
      const setName =
        side === "player" ? setRollingPlayerName : setRollingEnemyName;
      const setMonster = side === "player" ? setPlayerMonster : setEnemyMonster;

      if (allMonsters.length === 0 || !chosenMonster) {
        setMonster(chosenMonster ?? null);
        setRolling(false);
        return;
      }

      setRolling(true);

      const interval = setInterval(() => {
        const preview =
          allMonsters[Math.floor(Math.random() * allMonsters.length)];
        setName(preview?.name || "");
      }, ROLL_TICK_MS);

      const timeout = setTimeout(() => {
        clearInterval(interval);
        setMonster(chosenMonster);
        setRolling(false);
      }, ROLL_DURATION_MS);

      rollTimersRef.current.push(() => {
        clearInterval(interval);
        clearTimeout(timeout);
      });
    },
    [allMonsters],
  );

  const handleReroll = useCallback(() => {
    clearRollTimers();
    resetBattle(isLoggedIn ? playerMonster : null, null);

    if (isLoggedIn) {
      const nextEnemy = pickRandomMonster(allMonsters, {
        excludeUserId: userId,
        excludeMonsterId: playerMonster?.id ?? enemyMonster?.id ?? null,
      });
      animateRoll("enemy", nextEnemy);
      return;
    }

    const nextPlayer = pickRandomMonster(allMonsters, {
      excludeMonsterId: playerMonster?.id ?? null,
    });
    const nextEnemy = pickRandomMonster(allMonsters, {
      excludeMonsterId: nextPlayer?.id ?? null,
    });

    animateRoll("player", nextPlayer);
    animateRoll("enemy", nextEnemy);
  }, [
    allMonsters,
    animateRoll,
    clearRollTimers,
    enemyMonster?.id,
    isLoggedIn,
    playerMonster,
    resetBattle,
    userId,
  ]);

  useEffect(() => {
    const initTimer = setTimeout(() => {
      handleReroll();
    }, 0);

    return () => {
      clearTimeout(initTimer);
      clearRollTimers();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [allMonsters, isLoggedIn, userId]);

  const handleSelectPlayer = (_, selected) => {
    setPlayerMonster(selected);
    resetBattle(selected, enemyMonster);
  };

  const isBusy =
    isRollingPlayer || isRollingEnemy || battleStatus === "fighting";
  const canStartBattle =
    Boolean(playerMonster) && Boolean(enemyMonster) && !isBusy;

  const latestTurn = battleLog[battleLog.length - 1] || null;
  const winnerMonster =
    winnerSide === "player"
      ? playerMonster
      : winnerSide === "enemy"
        ? enemyMonster
        : null;

  const emptyLoggedContent = (
    <Stack spacing={2} sx={{ alignItems: "center", maxWidth: 250 }}>
      <Typography variant="body2" sx={{ color: "text.secondary" }}>
        {myMonsters.length > 0
          ? "Escolha um dos seus monstros na lista acima para entrar na arena."
          : "Você ainda não criou nenhum monstro para batalhar."}
      </Typography>

      {myMonsters.length === 0 && (
        <ExpandableButton href="/monsters/new" label="Criar monstro">
          <AddIcon />
        </ExpandableButton>
      )}
    </Stack>
  );

  return (
    <Stack spacing={3}>
      {/* Barra superior de seleção / sorteio */}
      <Stack
        direction={{ xs: "column", sm: "row" }}
        spacing={2}
        sx={{
          alignItems: { xs: "stretch", sm: "center" },
          justifyContent: "space-between",
        }}
      >
        {isLoggedIn ? (
          <Autocomplete
            options={myMonsters}
            value={playerMonster}
            disabled={battleStatus === "fighting"}
            onChange={handleSelectPlayer}
            getOptionLabel={(option) => option?.name || ""}
            isOptionEqualToValue={(option, value) => option.id === value.id}
            noOptionsText="Nenhum monstro encontrado"
            sx={{ width: { xs: "100%", sm: 340 } }}
            renderOption={(props, option) => {
              const { key, ...rest } = props;
              return (
                <Box
                  component="li"
                  key={key}
                  {...rest}
                  sx={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    gap: 1.5,
                  }}
                >
                  <Typography variant="body2" noWrap sx={{ fontWeight: 600 }}>
                    {option.name}
                  </Typography>
                  <ElementChip type={option.type} />
                </Box>
              );
            }}
            renderInput={(params) => (
              <TextField
                {...params}
                size="small"
                label="Seu monstro"
                placeholder="Pesquisar nos seus monstros..."
              />
            )}
          />
        ) : (
          <Typography variant="body2" sx={{ color: "text.secondary" }}>
            Modo visitante: criaturas sorteadas aleatoriamente.
          </Typography>
        )}

        <Box sx={{ display: "flex", justifyContent: "flex-end" }}>
          <ExpandableButton
            onClick={handleReroll}
            label={isLoggedIn ? "Sortear oponente" : "Sortear novamente"}
            disabled={isBusy}
          >
            <CasinoIcon />
          </ExpandableButton>
        </Box>
      </Stack>

      {/* Arena: 2 cards laterais com o VS centralizado no meio */}
      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: { xs: "1fr", md: "1fr auto 1fr" },
          gap: 3,
          alignItems: "center",
        }}
      >
        {isRollingPlayer || !playerMonster ? (
          <BattleMonsterPlaceholder
            side="player"
            loading={isRollingPlayer}
            rollingName={rollingPlayerName}
          >
            {emptyLoggedContent}
          </BattleMonsterPlaceholder>
        ) : (
          <BattleMonsterCard
            side="player"
            monster={playerMonster}
            maxHp={getBattleMaxHp(playerMonster)}
            currentHp={playerHp}
            animation={playerAnim}
            floatingEvent={playerFloat}
            isWinner={winnerSide === "player"}
          />
        )}

        <Stack spacing={1} sx={{ alignItems: "center" }}>
          <Chip
            label="VS"
            sx={(theme) => ({
              px: 1.5,
              py: 2.5,
              fontFamily: theme.typography.h6?.fontFamily,
              fontSize: "1.15rem",
              fontWeight: 900,
              letterSpacing: 1.5,
              borderRadius: 99,
            })}
          />
          {currentTurn > 0 && (
            <Chip
              size="small"
              variant="outlined"
              label={`Turno ${currentTurn}`}
              sx={{ fontWeight: 700 }}
            />
          )}
        </Stack>

        {isRollingEnemy || !enemyMonster ? (
          <BattleMonsterPlaceholder
            side="enemy"
            loading={isRollingEnemy}
            rollingName={rollingEnemyName}
          />
        ) : (
          <BattleMonsterCard
            side="enemy"
            monster={enemyMonster}
            maxHp={getBattleMaxHp(enemyMonster)}
            currentHp={enemyHp}
            animation={enemyAnim}
            floatingEvent={enemyFloat}
            isWinner={winnerSide === "enemy"}
          />
        )}
      </Box>

      {/* Controles de combate e placar */}
      {battleStatus === "idle" && (
        <Box sx={{ display: "flex", justifyContent: "center" }}>
          <Button
            variant="contained"
            size="large"
            startIcon={<FlashOnIcon />}
            disabled={!canStartBattle}
            onClick={startBattle}
            sx={{
              px: 4,
              py: 1.25,
              borderRadius: 99,
              fontWeight: 800,
              letterSpacing: 0.5,
            }}
          >
            Iniciar Batalha
          </Button>
        </Box>
      )}

      {battleStatus === "fighting" && (
        <Paper
          variant="outlined"
          sx={{
            p: 2,
            borderRadius: 3,
            display: "flex",
            flexDirection: { xs: "column", sm: "row" },
            alignItems: { xs: "stretch", sm: "center" },
            justifyContent: "space-between",
            gap: 2,
          }}
        >
          <Typography variant="body2" sx={{ fontWeight: 600 }}>
            {latestTurn?.summary || "Preparando o primeiro ataque..."}
          </Typography>

          <Button
            size="small"
            variant="outlined"
            startIcon={<FastForwardIcon />}
            onClick={skipAnimation}
            sx={{ flexShrink: 0, borderRadius: 99, fontWeight: 700 }}
          >
            Pular animação
          </Button>
        </Paper>
      )}

      {battleStatus === "finished" && (
        <BattleResultBanner
          winnerSide={winnerSide}
          winnerMonster={winnerMonster}
          totalTurns={battleLog.length}
          playerHp={playerHp}
          enemyHp={enemyHp}
          isLoggedIn={isLoggedIn}
          onRematch={startBattle}
          onReroll={handleReroll}
        />
      )}

      <BattleLogPanel battleLog={battleLog} />
    </Stack>
  );
}
