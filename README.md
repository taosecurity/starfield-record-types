# Starfield Record Types

This page is a plain-English guide to every record type in `Starfield.esm`, the four-letter codes such as GMST, KYWD, NPC_, CELL and QUST. It was read from the game's main data file (game version 1.16.244.0).

**View it here:** https://taosecurity.github.io/starfield-record-types/

## Example

Say a conflict report or xEdit shows you the code `GMST` and you don't know what it is.

1. Open the page and type `GMST` in the search box.
2. The row says that GMST is a **Game Setting** in the "Settings & lists" category. It is "one of the engine's tuning numbers or texts, such as jump height or how fast time passes in space."
3. The row also shows that `Starfield.esm` holds 2,312 of these records, with the real example `fCalendarTimeScaleSpace`, and that the game itself defines thousands more.

Now you know that a mod with a GMST record changes one of the game's settings. You can look the setting up on [Starfield Game Settings](https://taosecurity.github.io/starfield-game-settings/) and check it in the console with `getgs`.

## What's on the page

- The page lists 180 record types in 10 categories. Each one has its xEdit name, a short explanation, its record count and a real Editor ID from `Starfield.esm`.
- A short introduction explains plugins, records, Form IDs and Editor IDs, groups, and how overrides and load order cause conflicts.
- A table shows the record types that console commands work with, linked to the [Starfield Console Commands](https://taosecurity.github.io/starfield-console-commands/) page.
- You can search across codes, names, explanations and Editor IDs.

What's new: see the top of the [live page](https://taosecurity.github.io/starfield-record-types/).

## Words used here

- **Plugin:** a mod's data file (`.esm`, plus `.esp` while a mod is being made in the Creation Kit). It adds or changes records in the game. Starfield doesn't use `.esl` files: a light or medium plugin is an `.esm` with a flag set inside it.
- **Master:** a plugin that another plugin needs loaded before it. Starfield.esm is the master of nearly every mod.
- **Record:** one thing in a plugin, such as a weapon, a quest, a location or a setting.
- **Record type:** the four-letter code at the start of a record, such as `WEAP` for a weapon or `QUST` for a quest.
- **Form ID:** a record's number, such as `0002B560`. The first two digits depend on the load order.
- **Editor ID:** a record's readable name, such as `Ammo_556`, used by the Creation Kit and xEdit.
- **Load order:** the order the game loads plugins in. When two plugins change the same record, the one loaded later wins.
- **Override:** a later plugin's copy of a record from an earlier one, which replaces it in the game.
- **xEdit (SF1Edit):** a community tool for viewing and editing plugins record by record.
- **Console:** the PC command line inside the game, opened with ~.

## How it was made

- The record types and counts were read from `Starfield.esm`, game version 1.16.244.0.
- The record type names are the ones xEdit uses. The explanations are our own. Types marked "not sure" are little documented, so treat those as a best guess.
- The page shows only names, counts and Editor IDs. Mods and the add-on files add more records.
- The list is regenerated after game updates.

## Found a mistake?

Open an issue: https://github.com/taosecurity/starfield-record-types/issues

## Credits and license

Richard Bejtlich of [Richard Presents Starfield Essentials](https://www.youtube.com/@RichardBejtlich) made this page. More Starfield tools and references are on the [Richard Presents Development Hub](https://taosecurity.github.io/).

This is an unofficial guide, not made or endorsed by Bethesda. Starfield is a trademark of ZeniMax Media.

The page is `index.html`, with its styles and scripts in `assets/` and no external dependencies. Its code (layout and search) is under the MIT license; see [LICENSE](LICENSE). Starfield and its names, text and data belong to their owners.
