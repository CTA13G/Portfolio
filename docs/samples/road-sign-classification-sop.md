---
id: road-sign-classification-sop
title: Road Sign Classification SOP
sidebar_label: Road Sign Classification SOP
sidebar_position: 4
description: Standard Operating Procedure for quality checking and classifying street-level road sign snippets in Cluster Mode and Map Entity Mode.
---

# Road Sign Classification SOP

:::info Sample Context
* **Organization:** Uber (Autonomous & Mapping Operations)
* **Role:** Pre-Production & Technical Writer (Author, v1.0–v1.3)
* **Audience:** Geospatial & Mapping Quality Control Operators
* **Release Status:** Approved for external portfolio use following project deprecation
:::

## Overview

This Standard Operating Procedure (SOP) explains how to navigate and operate the **Road Sign Classification (RSC)** Quality Control (QC) tool.

The RSC tool performs two core functions:
1. **Classify road signs** from street-level imagery snippets using a standardized sign catalog.
2. **Eliminate unnecessary data** by filtering out invalid, obstructed, or non-cataloged captures.

Operators begin every task in **Cluster Mode**, reviewing groups of snippets pre-sorted by an automated classifier. Once all clusters are verified, the tool transitions to **Map Entity Mode** to classify individual snippets excluded during the first pass.

---

## Core Terminology

* **Bounding Box:** The 3D cube surrounding the intended focal point (capture) of a snippet.
* **Normal:** The green and magenta line protruding from the center of a bounding box that indicates the location and orientation of the sign relative to the capture camera.
  * If the normal appears as a small dot (or is nearly invisible), the sign is facing directly toward the camera.
  * If the angle of the normal differs by **more than 30 degrees** from the plane of the sign, classify the snippet as **Junk**.
* **Shifts:** Occur when a bounding box matches the shape and size of a sign but is offset from its true location.
  * Shifts within **5 meters** of the actual sign are acceptable.
  * Shifts greater than 5 meters from the intended sign must be classified as **Junk**.
* **Stacked Signs:** Occur when a single snippet contains two or more distinct cataloged sign types sharing the same plane and pole (e.g., *Do Not Enter* and *Wrong Way*).
  * Do not stack a valid sign with **Junk**—ignore any junk elements inside the bounding box.
  * Label assignment order does not matter in Map Entity Mode.

---

## Classification Categories & Decision Rules

### Not in Catalog
Assigned to genuine road signs that do not have a matching category in the sign catalog, or signs whose text is too blurry to verify.
* **Common examples:** Street name signs, "AHEAD" warning modifiers (except *Signal Ahead*, which has its own category), or signs occluded by another sign.

### Junk
Assigned to snippets containing irrelevant, temporary, or unidentifiable objects.
* **Common examples:** Backs of signs, reflective chevrons, license plates, vehicles, commercial/business signs without navigational data, trees, temporary stands, and construction signs.

### Conditional Signs
Signs that apply only under specific conditions, such as time-of-day parking restrictions or permit requirements (e.g., *Handicapped Parking Only*). If a sign is identifiable but its condition is ambiguous, classify it as a **Conditional Sign**.

### Pull-Through Signs
Signs displaying route designations, destinations, distances, or points of interest:
* **Directional Pull-Through:** Contains an arrow indicating lane structure, upcoming turns, or direction of travel. If a sign includes both arrows and route numbers, classify it as **Directional**.
* **Navigational Pull-Through:** Contains text directions or distances without arrows. If a pull-through sign is partially cut off and arrow presence cannot be confirmed, classify it as **Navigational**.

### Shields
Stand-alone route markers located along the active highway or roadway itself (such as U.S. Interstate or state highway shields). Shields do not include directional arrows, though they may include cardinal direction plaques (*North*, *South*, *East*, *West*).

### Exclusion Decision Matrix

| Observation | Action in Cluster Mode | Shortcut |
| :--- | :--- | :--- |
| Matches the cluster's assigned label | Keep in cluster | None |
| Valid cataloged sign, but wrong label for this cluster | **Standard Exclusion** (send to Map Entity Mode) | <kbd>Left-Click</kbd> |
| Snippet contains multiple cataloged signs (Stacked Sign) | **Standard Exclusion** (send to Map Entity Mode) | <kbd>Left-Click</kbd> |
| Valid road sign, but no matching category in catalog | Mark as **Not in Catalog** | <kbd>Right-Click</kbd> |
| Non-sign object, sign back, chevron, temporary/construction sign, or excessive shift (>5m / >30°) | Mark as **Junk** | <kbd>Alt</kbd> + <kbd>Right-Click</kbd> |

---

## Tool Controls & Shortcuts

| Control | Action |
| :--- | :--- |
| <kbd>Left-Click</kbd> | Apply **Standard Exclusion** in Cluster Mode (marks snippet with a red **X** for Map Entity Mode). |
| <kbd>Alt</kbd> + <kbd>Left-Click</kbd> | Enlarge a snippet for closer inspection. |
| <kbd>Right-Click</kbd> | Mark snippet as **Not in Catalog** (red **X** with yellow badge). |
| <kbd>Alt</kbd> + <kbd>Right-Click</kbd> | Mark snippet as **Junk** (red **X** with trash icon). |
| <kbd>Double-Click</kbd> | Remove an assigned label in the Assigned Label Pane. |
| <kbd>Shift</kbd> + Hover | Preview regional variations of a cataloged sign icon. |
| <kbd>Enter</kbd> | Mark current cluster or entity as complete (turns banner green) and advance. |

---

## Operator Workflow

### Step 1: Launch a Classification QC Task
1. Open the Operator Console (**Bitoc**) and select the **Production Status** tab.
2. Select **`SSIE-RM3 04 IEQC`** from the **Pipeline Definition** drop-down menu and press <kbd>F5</kbd> to refresh.
3. Enter the **JobId** provided by your team lead in **Jump To Job**, or double-click a queued job marked with a teal or purple cube in the `ClassificationQC` step.
4. Click **View Manual Tasks** in the upper-right corner and press <kbd>F5</kbd> to refresh available tasks.
5. Click the **Play** icon to launch an available task.

:::danger Do Not Click the Stop Icon
Clicking the **Stop** icon terminates an active session belonging to another operator and causes them to lose all unsaved work.
:::

### Step 2: Process Snippets in Cluster Mode
1. Examine all snippets on the first cluster page. Use <kbd>Alt</kbd> + <kbd>Left-Click</kbd> to enlarge small or unclear captures.
2. Exclude any snippets that do not match the auto-classifier's assigned cluster label using **Standard Exclusion**, **Not in Catalog**, or **Junk**.
3. Press <kbd>Enter</kbd> to submit the page. Confirm the top banner turns **green** (a **red** banner indicates an incomplete entry).
4. Repeat until all clusters are processed; the tool will automatically transition to **Map Entity Mode**.

### Step 3: Classify Individual Snippets in Map Entity Mode
1. Click the first snippet to activate it.
2. Select the matching sign icon(s) from the catalog in the right-hand pane. For stacked signs, select every applicable icon.
3. Leave any text fields beneath label icons completely blank.
4. Press <kbd>Enter</kbd> to confirm the snippet and advance to the next item.
5. Once all snippets are green, click the red **X** in the upper-right corner to close and submit the task.

:::warning Handling Incomplete Task Prompts
If the exit dialog warns that clusters or snippets remain unprocessed, click **No** to return and finish them. Clicking **Yes** fails the task and discards all work.
:::

---

## Revision History

| Version | Date | Summary of Changes | Author | Reviewer |
| :--- | :--- | :--- | :--- | :--- |
| **v1.0** | 2015-11-11 | Initial process development and SOP creation | Corbin Anderson | Michael Lee, Marlon Maloney |
| **v1.1** | 2015-12-10 | Workflow edits and shortcut updates | Corbin Anderson | Keith Seifert |
| **v1.2** | 2015-12-30 | Full rewrite and classification rule updates | Corbin Anderson | Michael Lee, Marlon Maloney |
| **v1.3** | 2016-04-05 | Updated shift tolerances, pull-through rules, and examples | Corbin Anderson | Sadaf Zahedi |
