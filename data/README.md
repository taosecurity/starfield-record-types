# Starfield Record Types: data files

This folder holds the data behind [Starfield Record Types](https://taosecurity.github.io/starfield-record-types/) as plain files that scripts and AI tools can read.

The page explains the record types in Starfield.esm, such as NPC_ for characters and WEAP for weapons, with how many records each has. The files below hold the same lists.

The data was read from Starfield game version 1.16.244.0.

## Files

- `record-types.json` and `record-types.csv` hold every record type in Starfield.esm (180 rows).
- `addon-record-types.json` and `addon-record-types.csv` hold the record types only the official add-ons use (6 rows).
- `field-codes.json` and `field-codes.csv` hold the codes on the page that are not record types (33 rows).

Each JSON file is one object with the keys `game_version`, `generated` (the date the files were made), `source` (the page address), `fields` (a one-sentence description of every field) and `rows` (the list of records). Each CSV file holds the same rows in UTF-8 with a header row.

Where a field is a list, the JSON file holds a real list. The CSV file joins the values with a semicolon and a space (`; `), and splitting the cell on that text recovers the list.

Yes-or-no fields appear as `true` or `false` in the JSON files and as the text `true` or `false` in the CSV files. A value that does not apply appears as an empty string (or an empty list) in the JSON files and as an empty cell in the CSV files.

## Every record type in Starfield.esm

Each row is one record type that Starfield.esm uses. The rows are sorted by code.

| Field | Meaning |
| --- | --- |
| `code` | The record type's four-letter code, such as NPC_ or WEAP. |
| `name` | The record type's name as xEdit spells it. It is empty when xEdit has no name. |
| `category` | The page category the record type is listed under. |
| `description` | A short explanation of what the record type is. |
| `records` | How many records of this type Starfield.esm holds. |
| `sample_editor_id` | One example Editor ID of a record of this type. It is empty when the records have no Editor IDs. |
| `in_cells` | True when the records live inside cells and not in a top-level group of their own. |
| `not_sure` | True when the explanation is our best guess and may be wrong. |

## The record types only the official add-ons use

Starfield.esm does not use these types, but the official add-on plugins do.

| Field | Meaning |
| --- | --- |
| `code` | The record type's four-letter code. |
| `name` | The record type's name as xEdit spells it. It is empty when xEdit has no name. |
| `description` | A short explanation of what the record type is. |
| `records` | How many records of this type the official add-on plugins hold in all. |
| `found_in` | The plugins that hold the type, each with its record count. |
| `sample_editor_id` | One example Editor ID of a record of this type. It is empty when the records have no Editor IDs. |
| `not_sure` | True when the explanation is our best guess and may be wrong. |

## The codes on the page that are not record types

These are the codes for the parts inside records, such as subrecords and flags. Each row is one code.

| Field | Meaning |
| --- | --- |
| `group` | The group the page puts the code in, such as subrecord codes. |
| `code` | The four-letter code. |
| `meaning` | What the code means. |
| `used_in_record_types` | The record types whose records use the code. The list is empty for codes that only mods use. |

## Notes

The record counts are for Starfield.esm only, not for the add-on plugins.

Only record type codes, names, counts and example Editor IDs are included. No game code or game files are in this folder.

## License

The page code is under the MIT License; the full text is in the LICENSE file at https://github.com/taosecurity/starfield-record-types/blob/main/LICENSE. Starfield and its names, text and data belong to their owners.
