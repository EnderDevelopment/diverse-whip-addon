# Whip Collection – Minecraft Bedrock Add-on

Whip Collection is a Minecraft Bedrock add-on that adds five craftable-style whip items (wooden, stone, copper, golden, and diamond), each with a unique combat ability powered by the official Script API. Aim at a mob and use the whip to crack it: pull enemies toward you, launch them into the air with a shockwave, call down a lightning strike, set targets ablaze, or blink next to your target with a brief Strength boost. Every whip has its own range, durability, and enchantability, shares a common cooldown category, and works in any world with cheats or `/give` access.

## Install

1. Download the `.mcaddon` file.
2. Open it on any device running Minecraft Bedrock Edition — the behavior pack and resource pack are imported automatically.
3. Create or edit a world and enable both **Whip Collection** (behavior pack) and **Whip Collection Resources** (resource pack).
4. Make sure the world allows the Script API (default in modern versions).

## Use

1. Give yourself a whip with `/give`, for example:
   - `/give @s whip:wooden_whip`
   - `/give @s whip:stone_whip`
   - `/give @s whip:copper_whip`
   - `/give @s whip:golden_whip`
   - `/give @s whip:diamond_whip`
2. Aim at a mob within the whip's range (12–16 blocks depending on the whip).
3. Right-click / long-press to use the whip. The ability triggers on the first target hit by the ray.
4. Abilities:
   - **Wooden Whip** – pulls the target toward you.
   - **Stone Whip** – launches the target into the air and deals 4 damage with an explosion particle.
   - **Copper Whip** – summons a lightning bolt on the target.
   - **Golden Whip** – ignites the target for 6 seconds and deals fire damage.
   - **Diamond Whip** – teleports you next to the target and grants Strength II for 5 seconds.
5. Each use deals 2 durability damage; whips break with an explosion particle when fully used. All whips share a 2-second cooldown and can be enchanted and repaired like swords.

## Notes

- Add 16x16 PNG textures at `WhipCollection_RP/textures/items/<name>.png` for the item icons; without them items appear as missing-texture placeholders.
- Abilities were validated for syntax and structure but not tested in-game.

---

More Minecraft Bedrock add-on projects by EnderDevelopment: https://github.com/EnderDevelopment

Project page: https://dash.enderdevelopment.com/community/c4afa494-fbbe-443d-86cd-eda3cf1acae9?utm_source=github&utm_medium=readme&utm_campaign=auto_publish&utm_content=c4afa494-fbbe-443d-86cd-eda3cf1acae9
