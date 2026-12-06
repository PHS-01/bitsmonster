"use client";

import { getBattleMaxHp, simulateBattle } from "@/lib/battle";
import { useCallback, useEffect, useRef, useState } from "react";

const TURN_INTERVAL_MS = 1050;
const IMPACT_DELAY_MS = 280;

function formatTurnSummary(turn, attackerName, defenderName, outcome, damage) {
  if (turn.message) return turn.message;
  if (outcome === "dodged") {
    return `${defenderName} esquivou do ataque de ${attackerName}!`;
  }
  if (outcome === "blocked") {
    return `${defenderName} bloqueou parcialmente e sofreu ${damage} de dano.`;
  }
  const suffix =
    turn.effectiveness === "super"
      ? " (Super efetivo!)"
      : turn.effectiveness === "weak"
        ? " (Pouco efetivo)"
        : "";
  const critPrefix = outcome === "crit" ? "Golpe crítico! " : "";
  return `${critPrefix}${attackerName} causou ${damage} de dano em ${defenderName}${suffix}.`;
}

export function useBattlePlayback(playerMonster, enemyMonster) {
  const timersRef = useRef([]);
  const pendingResultRef = useRef(null);

  const [battleStatus, setBattleStatus] = useState("idle"); // "idle" | "fighting" | "finished"
  const [playerHp, setPlayerHp] = useState(0);
  const [enemyHp, setEnemyHp] = useState(0);
  const [playerAnim, setPlayerAnim] = useState(null);
  const [enemyAnim, setEnemyAnim] = useState(null);
  const [playerFloat, setPlayerFloat] = useState(null);
  const [enemyFloat, setEnemyFloat] = useState(null);
  const [currentTurn, setCurrentTurn] = useState(0);
  const [battleLog, setBattleLog] = useState([]);
  const [winnerSide, setWinnerSide] = useState(null);

  const clearTimers = useCallback(() => {
    timersRef.current.forEach((id) => clearTimeout(id));
    timersRef.current = [];
  }, []);

  const resetBattle = useCallback(
    (nextPlayer = playerMonster, nextEnemy = enemyMonster) => {
      clearTimers();
      pendingResultRef.current = null;
      setBattleStatus("idle");
      setWinnerSide(null);
      setCurrentTurn(0);
      setBattleLog([]);
      setPlayerAnim(null);
      setEnemyAnim(null);
      setPlayerFloat(null);
      setEnemyFloat(null);
      setPlayerHp(nextPlayer ? getBattleMaxHp(nextPlayer) : 0);
      setEnemyHp(nextEnemy ? getBattleMaxHp(nextEnemy) : 0);
    },
    [clearTimers, enemyMonster, playerMonster],
  );

  useEffect(() => {
    if (battleStatus === "idle") {
      setPlayerHp(playerMonster ? getBattleMaxHp(playerMonster) : 0);
      setEnemyHp(enemyMonster ? getBattleMaxHp(enemyMonster) : 0);
    }
  }, [playerMonster, enemyMonster, battleStatus]);

  useEffect(() => clearTimers, [clearTimers]);

  const startBattle = useCallback(() => {
    if (!playerMonster || !enemyMonster) return;

    clearTimers();

    const pMax = getBattleMaxHp(playerMonster);
    const eMax = getBattleMaxHp(enemyMonster);

    setPlayerHp(pMax);
    setEnemyHp(eMax);
    setPlayerAnim(null);
    setEnemyAnim(null);
    setPlayerFloat(null);
    setEnemyFloat(null);
    setWinnerSide(null);
    setCurrentTurn(0);
    setBattleLog([]);
    setBattleStatus("fighting");

    const simulation = simulateBattle(playerMonster, enemyMonster);
    const turns = Array.isArray(simulation?.turns) ? simulation.turns : [];

    let runningPlayerHp = pMax;
    let runningEnemyHp = eMax;
    const fullLog = [];

    turns.forEach((turn, idx) => {
      const attackerSide =
        turn.attacker === "player" || turn.attackerId === playerMonster.id
          ? "player"
          : "enemy";
      const defenderSide = attackerSide === "player" ? "enemy" : "player";

      const attackerName =
        attackerSide === "player" ? playerMonster.name : enemyMonster.name;
      const defenderName =
        defenderSide === "player" ? playerMonster.name : enemyMonster.name;

      const damage = Math.max(0, Number(turn.damage) || 0);
      const outcome =
        turn.outcome ||
        (turn.dodged
          ? "dodged"
          : turn.blocked
            ? "blocked"
            : turn.crit
              ? "crit"
              : "hit");
      const effectiveness = turn.effectiveness || "neutral";

      if (typeof turn.playerHpAfter === "number") {
        runningPlayerHp = Math.max(0, turn.playerHpAfter);
      } else if (defenderSide === "player") {
        runningPlayerHp = Math.max(0, runningPlayerHp - damage);
      }

      if (typeof turn.enemyHpAfter === "number") {
        runningEnemyHp = Math.max(0, turn.enemyHpAfter);
      } else if (defenderSide === "enemy") {
        runningEnemyHp = Math.max(0, runningEnemyHp - damage);
      }

      const snapPlayerHp = runningPlayerHp;
      const snapEnemyHp = runningEnemyHp;
      const turnNumber = turn.turn ?? idx + 1;
      const stepKey = `${turnNumber}-${idx}`;

      const logEntry = {
        id: stepKey,
        turn: turnNumber,
        attackerSide,
        attackerName,
        outcome,
        effectiveness,
        damage,
        summary: formatTurnSummary(
          turn,
          attackerName,
          defenderName,
          outcome,
          damage,
        ),
      };
      fullLog.push(logEntry);

      const attackTimer = setTimeout(() => {
        setCurrentTurn(turnNumber);
        if (attackerSide === "player") {
          setPlayerAnim({ type: "attack", key: `atk-${stepKey}` });
          setEnemyAnim(null);
        } else {
          setEnemyAnim({ type: "attack", key: `atk-${stepKey}` });
          setPlayerAnim(null);
        }
      }, idx * TURN_INTERVAL_MS);

      const impactTimer = setTimeout(
        () => {
          const reactionType =
            outcome === "dodged"
              ? "dodge"
              : outcome === "blocked"
                ? "block"
                : "hit";

          const floatPayload = {
            id: `flt-${stepKey}`,
            outcome,
            damage,
            effectiveness,
          };

          if (defenderSide === "player") {
            setPlayerAnim({ type: reactionType, key: `def-${stepKey}` });
            setPlayerFloat(floatPayload);
          } else {
            setEnemyAnim({ type: reactionType, key: `def-${stepKey}` });
            setEnemyFloat(floatPayload);
          }

          setPlayerHp(snapPlayerHp);
          setEnemyHp(snapEnemyHp);
          setBattleLog((prev) => [...prev, logEntry]);
        },
        idx * TURN_INTERVAL_MS + IMPACT_DELAY_MS,
      );

      timersRef.current.push(attackTimer, impactTimer);
    });

    const resolvedWinner =
      simulation?.winner === "player" || simulation?.winner === "enemy"
        ? simulation.winner
        : simulation?.winnerId === playerMonster.id
          ? "player"
          : simulation?.winnerId === enemyMonster.id
            ? "enemy"
            : runningPlayerHp > runningEnemyHp
              ? "player"
              : runningEnemyHp > runningPlayerHp
                ? "enemy"
                : "draw";

    pendingResultRef.current = {
      finalPlayerHp: runningPlayerHp,
      finalEnemyHp: runningEnemyHp,
      winner: resolvedWinner,
      fullLog,
      totalTurns: turns.length,
    };

    const finishTimer = setTimeout(
      () => {
        setPlayerAnim(null);
        setEnemyAnim(null);
        setPlayerFloat(null);
        setEnemyFloat(null);
        setWinnerSide(resolvedWinner);
        setBattleStatus("finished");
        pendingResultRef.current = null;
      },
      turns.length * TURN_INTERVAL_MS + 400,
    );

    timersRef.current.push(finishTimer);
  }, [clearTimers, enemyMonster, playerMonster]);

  const skipAnimation = useCallback(() => {
    const result = pendingResultRef.current;
    if (!result) return;

    clearTimers();
    setPlayerHp(result.finalPlayerHp);
    setEnemyHp(result.finalEnemyHp);
    setBattleLog(result.fullLog);
    setCurrentTurn(result.totalTurns);
    setPlayerAnim(null);
    setEnemyAnim(null);
    setPlayerFloat(null);
    setEnemyFloat(null);
    setWinnerSide(result.winner);
    setBattleStatus("finished");
    pendingResultRef.current = null;
  }, [clearTimers]);

  return {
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
  };
}
