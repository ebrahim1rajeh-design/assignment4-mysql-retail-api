# Part 1: ERD Diagram — Musicana Records

## Entities & Attributes

1. **Musician**
   - `ID` (Primary Key)
   - `name`
   - `address` (Composite Attribute: `street`, `city`)
   - `phone_number`

2. **Instrument**
   - `name` (Primary Key, Unique)
   - `musical_key` (e.g., `C`, `B-flat`, `E-flat`)

3. **Album**
   - `album_identifier` (Primary Key)
   - `title` (Unique)
   - `copyright_date`

4. **Song**
   - `title` (Primary Key, Unique)
   - `author`

---

## Relationships & Cardinalities

| Relationship | Entities | Cardinality | Description |
| :--- | :--- | :--- | :--- |
| **Plays** | `Musician` — `Instrument` | **M : N** | A musician may play several instruments, and a given instrument may be played by several musicians. |
| **Contains** | `Album` — `Song` | **1 : N** | Each album has a number of songs on it, and no song may appear on more than one album. |
| **Performs** | `Musician` — `Song` | **M : N** | Each song is performed by one or more musicians, and a musician may perform a number of songs. |
| **Produces** | `Musician` (Producer) — `Album` | **1 : N** | Each album has exactly one musician who acts as its producer, and a producer may produce several albums. |

---

## Visual ERD (Mermaid)

```mermaid
erDiagram
    MUSICIAN {
        int ID PK
        string name
        string street "Composite: address.street"
        string city "Composite: address.city"
        string phone_number
    }

    INSTRUMENT {
        string name PK "Unique"
        string musical_key
    }

    ALBUM {
        int album_identifier PK
        string title UK "Unique"
        date copyright_date
        int producer_id FK
    }

    SONG {
        string title PK "Unique"
        string author
        int album_identifier FK
    }

    MUSICIAN_INSTRUMENT {
        int musician_id PK, FK
        string instrument_name PK, FK
    }

    MUSICIAN_SONG {
        int musician_id PK, FK
        string song_title PK, FK
    }

    MUSICIAN ||--o{ MUSICIAN_INSTRUMENT : plays
    INSTRUMENT ||--o{ MUSICIAN_INSTRUMENT : played_by
    MUSICIAN ||--o{ ALBUM : produces
    ALBUM ||--|{ SONG : contains
    MUSICIAN ||--o{ MUSICIAN_SONG : performs
    SONG ||--o{ MUSICIAN_SONG : performed_by
```
