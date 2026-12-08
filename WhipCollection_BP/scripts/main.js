import { world, system, EntityDamageCause } from "@minecraft/server";

// Each whip: lunge raycast on use, then a unique ability.
// Wooden: pulls the target toward you. Stone: launches the target up.
// Copper: strikes lightning on the target. Golden: sets the target on fire.
// Diamond: teleports you to the target and gives you a short burst of strength.

const WHIPS = {
  "whip:wooden_whip": { range: 12, ability: "pull" },
  "whip:stone_whip": { range: 12, ability: "launch" },
  "whip:copper_whip": { range: 14, ability: "lightning" },
  "whip:golden_whip": { range: 14, ability: "ignite" },
  "whip:diamond_whip": { range: 16, ability: "blink" }
};

function raycastTarget(player, maxRange) {
  const headLoc = player.getHeadLocation();
  const dir = player.getViewDirection();
  const hits = player.dimension.getEntitiesFromRay(headLoc, dir, {
    maxDistance: maxRange,
    type: "minecraft:entity"
  });
  for (const hit of hits) {
    const ent = hit.entity;
    if (ent.id === player.id) continue;
    if (ent.typeId === "minecraft:item" || ent.typeId === "minecraft:arrow") continue;
    return ent;
  }
  return undefined;
}

function damageTool(player, amount) {
  const equip = player.getComponent("minecraft:equippable");
  if (!equip) return;
  const item = equip.getEquipment("Mainhand");
  if (!item) return;
  const dur = item.getComponent("minecraft:durability");
  if (!dur) return;
  if (dur.damage + amount >= dur.maxDurability) {
    equip.setEquipment("Mainhand", undefined);
    player.dimension.spawnParticle("minecraft:explode", player.location);
  } else {
    item.getComponent("minecraft:durability").damage = dur.damage + amount;
    equip.setEquipment("Mainhand", item);
  }
}

function applyAbility(player, target, ability) {
  const dim = player.dimension;
  const tLoc = target.location;
  switch (ability) {
    case "pull": {
      // Drag the target toward the player.
      const toPlayer = {
        x: player.location.x - tLoc.x,
        y: player.location.y - tLoc.y + 0.5,
        z: player.location.z - tLoc.z
      };
      const dist = Math.max(0.5, Math.sqrt(toPlayer.x ** 2 + toPlayer.y ** 2 + toPlayer.z ** 2));
      target.applyKnockback(
        toPlayer.x / dist,
        toPlayer.z / dist,
        Math.min(4, dist * 0.5),
        0.3
      );
      target.runCommand(`titleraw @s actionbar {"rawtext":[{"text":"Snagged by a whip!"}]}`);
      break;
    }
    case "launch": {
      // Cracks the ground: launches the target high into the air.
      target.applyKnockback(0, 0, 0, 1.4);
      target.applyDamage(4, { cause: EntityDamageCause.entityAttack, damagingEntity: player });
      dim.spawnParticle("minecraft:huge_explosion_emitter", { x: tLoc.x, y: tLoc.y + 0.5, z: tLoc.z });
      break;
    }
    case "lightning": {
      // Calls down a bolt of lightning on the target.
      dim.spawnEntity("minecraft:lightning_bolt", tLoc);
      break;
    }
    case "ignite": {
      // Sets the target ablaze.
      target.setOnFire(6, true);
      target.applyDamage(2, { cause: EntityDamageCause.fire, damagingEntity: player });
      break;
    }
    case "blink": {
      // Teleports you right next to the target, brief strength boost.
      const dir = player.getViewDirection();
      player.teleport(
        { x: tLoc.x - dir.x * 2, y: tLoc.y, z: tLoc.z - dir.z * 2 },
        { dimension: dim }
      );
      player.addEffect("strength", 100, { amplifier: 1, showParticles: false });
      dim.spawnParticle("minecraft:knockback_rocket_particle", tLoc);
      break;
    }
  }
}

world.beforeEvents.itemUse.subscribe((event) => {
  const player = event.source;
  const typeId = event.itemStack.typeId;
  const whip = WHIPS[typeId];
  if (!whip) return;
  system.run(() => {
    if (!player.isValid) return;
    const target = raycastTarget(player, whip.range);
    if (!target) {
      player.onScreenDisplay.setActionBar("No target in range.");
      return;
    }
    if (!target.isValid) return;
    applyAbility(player, target, whip.ability);
    damageTool(player, 2);
    player.onScreenDisplay.setActionBar("Whip cracked!");
  });
});

world.afterEvents.worldInitialize.subscribe(() => {
  world.sendMessage("§aWhip Collection loaded: wooden, stone, copper, golden and diamond whips.");
});
