---
id: legoport-sop
title: Legoport Airport Modeling SOP
sidebar_label: Legoport SOP
sidebar_position: 6
description: Standard Operating Procedure for modeling multi-level airport footprints, rider drop-off entrances, and airline check-in aisles in Nova.
---

# Legoport Airport Modeling SOP

:::info Sample Context
* **Organization:** Uber (Airports & Map Display Operations)
* **Author:** Corbin Anderson
* **Tooling:** Nova Geospatial Polygon & Places Editor
* **Stakeholders:** Airports Team, Map Display Team, Rider/Driver Experience Teams, GIS Team
:::

## Overview & Purpose

The **Legoport** initiative enriches airport geospatial data to improve rider drop-off accuracy. Using the **Nova** geospatial editor, operators model multi-level airport building footprints, pinpoint terminal drop-off entrances, and map individual airline check-in aisles with associated latitude/longitude coordinates.

---

## Evidence Sources & Data Layers

Operators combine four evidence layers inside Nova to model airport interiors accurately:
* **Aerial Imagery:** Satellite views used to trace outer airport property boundaries and building roofs.
* **Street Level Imagery (SLI):** Curbside imagery used to verify physical terminal doors and passenger drop-off zones.
* **Airport Terminal Maps:** Official floor plans sourced from airport authorities showing terminal levels and check-in counter layouts.
* **Pre-Production Places Spreadsheet:** Curated dataset of airline and terminal points of interest (POIs) linked during task completion.

---

## Step-by-Step Modeling Workflow

### 1. Create the Airport Property & Building Footprints
1. Open the assigned Area of Interest (AOI) in **Nova** and switch to **Polygon Mode**.
2. Press <kbd>Alt</kbd> + <kbd>2</kbd> to activate **Set Pen**.
3. Left-click around the outer perimeter of the entire airport property (including terminals and runways), then double-click the final corner to close the polygon.
4. In the **Attribute Panel**, set **Space Type** to **`LAND`** (fill turns green).
5. Trace individual terminal buildings inside the AOI and assign each building polygon a **Space Type** of **`STRUCTURE`**.

### 2. Duplicate Footprints for Building Levels
Every terminal footprint must have a dedicated level polygon before entrances or aisles are added—even if the terminal only has a single floor.
1. Select the terminal building footprint.
2. Hold <kbd>Alt</kbd> + <kbd>Left-Click</kbd> + Drag to duplicate the polygon, then align it directly over the original footprint.
3. Set the duplicated polygon's **Space Type** to **`BUILDING_LEVEL`**. Repeat for each floor shown on the terminal map.

### 3. Map Curbside Drop-Off Entrances
:::note Scope Constraint
Map **curbside rider drop-off entrances only**. Do not map interior boarding gates.
:::

1. Toggle on **Places**, **Buildings**, **Aerial Imagery**, and **Street Level Imagery (SLI)** layers.
2. Switch to **Places/Entrances Mode**.
3. Select the target `BUILDING_LEVEL` polygon and press <kbd>Alt</kbd> + <kbd>2</kbd> to place an entrance node on its perimeter.
4. Use SLI to verify exact curbside door locations and drag the entrance node to match.
5. Set each entrance node's **Space Type** to **`LAND`** and press <kbd>Ctrl</kbd> + <kbd>S</kbd> to save.

### 4. Model & Split Airline Check-In Aisles
1. Reference the airport terminal map to count how many airline check-in counters occupy each aisle.
2. Switch to **Polygon Mode** and press <kbd>Alt</kbd> + <kbd>3</kbd> (**Set Rectangle**) to trace each check-in aisle.
   * For angled or L-shaped aisles, combine multiple shapes using **Set Union** (<kbd>Alt</kbd> + <kbd>Shift</kbd> + <kbd>4</kbd>).
3. If an aisle serves multiple airlines, press <kbd>Alt</kbd> + <kbd>5</kbd> (**Set Split**) to divide the polygon into equal sections matching the number of airlines (e.g., an aisle with 8 airline counters splits into 8 equal sections). Leave single-airline aisles unsplit.
4. Assign all aisle polygons a **Space Type** of **`UNIT`**.

### 5. Associate Airline Places Data
1. Switch to **Places/Entrances Mode**.
2. Left-click the green **Places** data point for an airline, then hold <kbd>Ctrl</kbd> + <kbd>Left-Click</kbd> to select its corresponding aisle (`UNIT`) polygon.
3. Press <kbd>Alt</kbd> + <kbd>1</kbd> to link the Places record to the aisle polygon. *(If no Places data exists for a counter, leave it unassociated.)*
4. Press <kbd>Ctrl</kbd> + <kbd>S</kbd> to commit your edits.

:::tip Dissociating Incorrect Links
To unlink a Places point from an aisle, select both features (<kbd>Left-Click</kbd> + <kbd>Ctrl</kbd> + <kbd>Left-Click</kbd>), press <kbd>Alt</kbd> + <kbd>Shift</kbd> + <kbd>1</kbd>, verify the link is cleared, and save with <kbd>Ctrl</kbd> + <kbd>S</kbd>.
:::

---

## Nova Keyboard Shortcuts Reference

| Function | Shortcut |
| :--- | :--- |
| Toggle Hotkey Visor | <kbd>Alt</kbd> + <kbd>/</kbd> |
| Set Cursor / Associate Feature | <kbd>Alt</kbd> + <kbd>1</kbd> |
| Set Pen / Place Entrance | <kbd>Alt</kbd> + <kbd>2</kbd> |
| Set Rectangle | <kbd>Alt</kbd> + <kbd>3</kbd> |
| Set Circle | <kbd>Alt</kbd> + <kbd>4</kbd> |
| Set Split | <kbd>Alt</kbd> + <kbd>5</kbd> |
| Duplicate Polygon | <kbd>Alt</kbd> + Drag |
| Move Polygon | <kbd>Shift</kbd> + Drag |
| Rotate Polygon | <kbd>Alt</kbd> + <kbd>Shift</kbd> + Drag |
| Set Scale / Dissociate Feature | <kbd>Alt</kbd> + <kbd>Shift</kbd> + <kbd>1</kbd> |
| Set Extrude | <kbd>Alt</kbd> + <kbd>Shift</kbd> + <kbd>3</kbd> |
| Set Union | <kbd>Alt</kbd> + <kbd>Shift</kbd> + <kbd>4</kbd> |
| Set Intersect | <kbd>Alt</kbd> + <kbd>Shift</kbd> + <kbd>5</kbd> |
| Set Subtract | <kbd>Alt</kbd> + <kbd>Shift</kbd> + <kbd>S</kbd> |
| Select Polygon / Delete Vertex | <kbd>Ctrl</kbd> + <kbd>Click</kbd> |
| Delete Feature | <kbd>Ctrl</kbd> + <kbd>Delete</kbd> |
| Undo | <kbd>Ctrl</kbd> + <kbd>Z</kbd> |
| Save Edits | <kbd>Ctrl</kbd> + <kbd>S</kbd> |
