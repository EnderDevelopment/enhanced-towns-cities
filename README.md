# Enhanced Towns & Cities — Geopolitical World Generator for Minecraft Bedrock

Enhanced Towns & Cities is a Minecraft Bedrock Edition mod (behavior pack + resource pack) that generates a full open geopolitical world: nations, capitals, cities, towns, military bases and border posts are streamed around players as they explore. Built with the Minecraft Script API, it includes a GTA-style wanted/stars pursuit system, a role and quota catalogue per nation (police, military, government, civilian), high-command orders for leaders, four architectural visual styles (modern, classic, military, ruined) and war zones with destroyed buildings, all designed to stay performance-safe on consoles like PS4 thanks to a per-tick streaming builder.

## Install

1. Download the project and locate the `BP` (behavior pack) and `RP` (resource pack) folders.
2. Copy or move both folders into your Minecraft Bedrock `development_behavior_packs` and `development_resource_packs` folders (or import them as `.mcpack`/`.mcaddon` archives if repackaged).
3. Minecraft Bedrock 1.21.0 or newer is required.
4. Create or edit a world and add **Valonia BP (E.M.R.G.V)** as the behavior pack and **Valonia RP (Visual Pack)** as the resource pack.
5. Enable experiments if your version requires it for script packs, then start the world.

## Use

1. Join the world. Settlements (capitals, cities, towns, bases, border posts) generate automatically around each player as they move, using a streaming builder that places blocks a few per tick to avoid lag.
2. Explore to discover the seven nations of the world (Valonia, Irisia del Norte, Irisia Central, Federación AFFD, Zapinasem, Afgesastan, Imperium ASTRATA). Each nation generates its capital, surrounding cities and towns, military bases and border posts.
3. Buildings, streets, lamps, plazas, monuments, perimeter walls, watchtowers and gates are laid out deterministically per region, so the same world always looks the same.
4. In war zones (Irisia border, Afgesastan/Astrata border), settlements generate in ruined style with broken walls and damaged buildings.
5. The wanted system tracks stars (1–6) per player with a cooldown that lowers the level over time; responder tables and entity budgets scale with the star level.
6. High-command roles (authority level 3+) can issue orders such as patrols, reinforcements, roadblocks, border open/close, martial law, national alert and troop/armor deployment through the order catalogue in `command_orders.js`.
7. Adjust the world in `BP/scripts/world_data.js` (nation positions, counts, names, war zones) and tune generation radius in `city_generator.js` or the build budget in `streaming_builder.js`.

---

More Minecraft mod projects by EnderDevelopment: https://github.com/EnderDevelopment

Project page: https://dash.enderdevelopment.com/community/d529ceb1-7f14-41e9-ba18-8970ca933d64?utm_source=github&utm_medium=readme&utm_campaign=auto_publish&utm_content=d529ceb1-7f14-41e9-ba18-8970ca933d64
