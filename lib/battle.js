const TYPE_EFFECTIVENESS = {
  fire: {
    grass: 1.5,
    water: 0.75,
    fire: 0.75,
  },
  water: {
    fire: 1.5,
    grass: 0.75,
    electric: 0.75,
    water: 0.75,
  },
  grass: {
    water: 1.5,
    fire: 0.75,
    grass: 0.75,
  },
  electric: {
    water: 1.5,
    grass: 0.75,
    electric: 0.75,
  },
  normal: {},
};

const CRIT_CHANCE = 0.12;
const CRIT_MULTIPLIER = 1.5;
const BLOCK_DAMAGE_MULTIPLIER = 0.5;
const MAX_DODGE_CHANCE = 0.22;
const MAX_BLOCK_CHANCE = 0.25;
const MAX_ROUNDS = 40;

export function getTypeMultiplier(attackerType, defenderType) {
  const atk = String(attackerType ?? "normal").toLowerCase();
  const def = String(defenderType ?? "normal").toLowerCase();

  return TYPE_EFFECTIVENESS[atk]?.[def] ?? 1;
}

export function getEffectivenessLabel(multiplier) {
  if (multiplier > 1) return "super";
  if (multiplier < 1) return "weak";
  return "neutral";
}

export function getBattleMaxHp(monster) {
  const baseHp = Number(monster?.hp) || 50;
  return Math.max(20, Math.round(baseHp * 2));
}

export function getDodgeChance(attacker, defender) {
  const atkSpeed = Math.max(10, Number(attacker?.speed) || 50);
  const defSpeed = Math.max(10, Number(defender?.speed) || 50);
  const speedAdvantage = Math.max(0, defSpeed - atkSpeed);

  const chance = 0.04 + defSpeed * 0.0008 + speedAdvantage * 0.0012;
  return Math.min(MAX_DODGE_CHANCE, chance);
}

export function getBlockChance(defender) {
  const defStat = Math.max(10, Number(defender?.defense) || 50);
  const chance = 0.05 + defStat * 0.0018;
  return Math.min(MAX_BLOCK_CHANCE, chance);
}

export function pickRandomMonster(
  monsters = [],
  { excludeUserId = null, excludeMonsterId = null } = {},
  rng = Math.random,
) {
  if (!Array.isArray(monsters) || monsters.length === 0) {
    return null;
  }

  let pool = monsters.filter((monster) => {
    if (!monster) return false;
    if (excludeUserId && monster.user_id === excludeUserId) return false;
    if (excludeMonsterId && monster.id === excludeMonsterId) return false;
    return true;
  });

  if (pool.length === 0) {
    pool = monsters.filter(
      (monster) =>
        monster && (!excludeMonsterId || monster.id !== excludeMonsterId),
    );
  }

  if (pool.length === 0) {
    pool = monsters.filter(Boolean);
  }

  const index = Math.floor(rng() * pool.length);
  return pool[index] ?? null;
}

export function calculateDamage(attacker, defender, rng = Math.random) {
  const multiplier = getTypeMultiplier(attacker?.type, defender?.type);
  const effectiveness = getEffectivenessLabel(multiplier);

  const dodgeChance = getDodgeChance(attacker, defender);
  if (rng() < dodgeChance) {
    return {
      damage: 0,
      isDodged: true,
      isBlocked: false,
      isCrit: false,
      outcome: "dodged",
      effectiveness,
      multiplier,
    };
  }

  const atk = Math.max(10, Number(attacker?.attack) || 50);
  const def = Math.max(10, Number(defender?.defense) || 50);
  const variance = 0.9 + rng() * 0.2;
  const baseDamage = (atk * 22) / (def + 30);

  const blockChance = getBlockChance(defender);
  const isBlocked = rng() < blockChance;

  const isCrit = !isBlocked && rng() < CRIT_CHANCE;
  const critFactor = isCrit ? CRIT_MULTIPLIER : 1;
  const blockFactor = isBlocked ? BLOCK_DAMAGE_MULTIPLIER : 1;

  const damage = Math.max(
    1,
    Math.round(baseDamage * multiplier * critFactor * blockFactor * variance),
  );

  const outcome = isBlocked ? "blocked" : isCrit ? "crit" : "hit";

  return {
    damage,
    isDodged: false,
    isBlocked,
    isCrit,
    outcome,
    effectiveness,
    multiplier,
  };
}

function buildTurnMessage({
  attackerName,
  defenderName,
  damage,
  effectiveness,
  isDodged,
  isBlocked,
  isCrit,
  ko,
}) {
  if (isDodged) {
    return `${attackerName} atacou, mas ${defenderName} desviou com agilidade!`;
  }

  const parts = [
    `${attackerName} atacou ${defenderName} e causou ${damage} de dano`,
  ];

  if (effectiveness === "super") {
    parts.push("(Super efetivo!)");
  } else if (effectiveness === "weak") {
    parts.push("(Pouco efetivo...)");
  }

  if (isBlocked) {
    parts.push("Defesa ativada — dano reduzido!");
  } else if (isCrit) {
    parts.push("Acerto crítico!");
  }

  if (ko) {
    parts.push(`${defenderName} foi derrotado!`);
  }

  return parts.join(" ");
}

function createFighterState(monster, side) {
  const maxHp = getBattleMaxHp(monster);

  return {
    side,
    id: monster.id,
    name: monster.name,
    type: monster.type ?? "normal",
    speed: Number(monster.speed) || 50,
    attack: Number(monster.attack) || 50,
    defense: Number(monster.defense) || 50,
    maxHp,
    currentHp: maxHp,
    raw: monster,
  };
}

export function simulateBattle(playerMonster, enemyMonster, rng = Math.random) {
  if (!playerMonster || !enemyMonster) {
    throw new Error("Dois monstros são necessários para iniciar a batalha.");
  }

  const player = createFighterState(playerMonster, "player");
  const enemy = createFighterState(enemyMonster, "enemy");

  const turns = [];
  let round = 0;

  while (player.currentHp > 0 && enemy.currentHp > 0 && round < MAX_ROUNDS) {
    round += 1;

    const playerFirst =
      player.speed === enemy.speed ? rng() < 0.5 : player.speed > enemy.speed;

    const order = playerFirst
      ? [
          { attacker: player, defender: enemy },
          { attacker: enemy, defender: player },
        ]
      : [
          { attacker: enemy, defender: player },
          { attacker: player, defender: enemy },
        ];

    for (const { attacker, defender } of order) {
      if (attacker.currentHp <= 0 || defender.currentHp <= 0) break;

      const {
        damage,
        isDodged,
        isBlocked,
        isCrit,
        outcome,
        effectiveness,
        multiplier,
      } = calculateDamage(attacker, defender, rng);

      defender.currentHp = Math.max(0, defender.currentHp - damage);
      const ko = defender.currentHp === 0;

      turns.push({
        step: turns.length + 1,
        round,
        attackerSide: attacker.side,
        defenderSide: defender.side,
        attackerId: attacker.id,
        attackerName: attacker.name,
        defenderId: defender.id,
        defenderName: defender.name,
        damage,
        isDodged,
        isBlocked,
        isCrit,
        outcome,
        effectiveness,
        multiplier,
        defenderHpAfter: defender.currentHp,
        defenderMaxHp: defender.maxHp,
        playerHpAfter: player.currentHp,
        enemyHpAfter: enemy.currentHp,
        ko,
        message: buildTurnMessage({
          attackerName: attacker.name,
          defenderName: defender.name,
          damage,
          effectiveness,
          isDodged,
          isBlocked,
          isCrit,
          ko,
        }),
      });

      if (ko) break;
    }
  }

  const playerRatio = player.currentHp / player.maxHp;
  const enemyRatio = enemy.currentHp / enemy.maxHp;
  const winnerSide = playerRatio >= enemyRatio ? "player" : "enemy";

  return {
    winnerSide,
    winner: winnerSide === "player" ? playerMonster : enemyMonster,
    loser: winnerSide === "player" ? enemyMonster : playerMonster,
    playerInitialHp: player.maxHp,
    enemyInitialHp: enemy.maxHp,
    totalRounds: round,
    turns,
  };
}
