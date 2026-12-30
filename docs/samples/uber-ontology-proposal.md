---
id: uber-ontology-proposal
title: Ontology Redesign Proposal (RSC vs. MUTCD)
sidebar_label: Ontology Proposal
sidebar_position: 5
description: Information architecture proposal aligning Uber's Road Sign Classification ontology with U.S. federal MUTCD standards.
---

# Ontology Redesign Proposal: RSC vs. MUTCD

:::info Sample Context
* **Organization:** Uber (Mapping & Geospatial Operations)
* **Author:** Corbin Anderson
* **Artifact Type:** Taxonomy & Information Architecture Proposal
* **Objective:** Align internal Road Sign Classification (RSC) categories with the U.S. Federal Highway Administration's *Manual on Uniform Traffic Control Devices* (MUTCD) while preserving international mapping requirements.
:::

## Executive Summary & Goals

Uber's existing Road Sign Classification (RSC) ontology accommodates frequent additions, but its organic growth has created overlapping categories, non-standard groupings, and opaque internal IDs. This proposal outlines a streamlined taxonomy anchored to the **Manual on Uniform Traffic Control Devices (MUTCD)**—the U.S. federal standard governing traffic control devices—while accounting for state-level variations (such as California and Texas MUTCD supplements) and international equivalents (such as the UK TSRGD).

### Core Objectives
1. **Audit & Compare:** Map existing RSC categories against federal MUTCD classifications to identify redundancies and gaps.
2. **Re-Align Groupings:** Reorganize misplaced sign categories to match federal functional groupings without degrading mapping data fidelity.
3. **Condense the Catalog:** Deprecate ultra-rare or redundant sign types that add operator overhead without improving routing accuracy.
4. **Standardize Reference Codes:** Introduce human-readable reference codes modeled on MUTCD identifiers to simplify cross-team communication across engineering, operations, and consumers.

---

## Taxonomy Audit: Key Differences Identified

Comparing the active RSC sign catalog against national and state MUTCD standards revealed several structural discrepancies:

* **Speed Limit End:** Not present in the National MUTCD (though used in California and international markets such as the UK). Should be flagged as a regional/international extension rather than a core U.S. national baseline sign.
* **Text-Only Directionality Signs:** Text variants such as *Do Not Enter (Text)* and *Two-Way Traffic (Text)* are not recognized as standard MUTCD signs and typically appear only on private property or legacy signage.
* **Turn Restrictions & Conditional Plaques:** Standard MUTCD turn restrictions rely on symbolic signs for high-speed legibility, with time/day conditions attached as secondary plaques rather than standalone sign categories. Additionally, combined *No Right Turn / U-Turn* symbols reflect non-U.S. standards.
* **Regional Edge Cases:** *Protected Left on Green Arrow* was added for a localized Texas pilot and is rarely encountered elsewhere—making it a candidate for consolidation or deprecation.

---

## Proposed Category Re-Alignments

To improve operator recall and structural consistency, four category migrations are recommended:

| Sign / Sub-Category | Current RSC Category | Proposed Category | Rationale |
| :--- | :--- | :--- | :--- |
| **Turn Restrictions & Lane Control** | Split across separate groups | **Unified Lane & Turn Control** (with separate *HOV* sub-category) | Both sign families govern lane movement; aligns directly with MUTCD functional grouping. |
| **No Turn on Red** | Turn Restrictions | **Turn Signals** | "On Red" explicitly governs behavior at a signalized intersection, matching MUTCD classification. |
| **Two-Way Traffic** | Directionality | **Road Geometry / Warning Signs** | Functions as a physical roadway warning matching diamond warning sign shape, size, and color conventions. |
| **Traffic Light Ahead** | Turn Signals | **Intersection Control** | Does not govern turning movements; belongs alongside *Traffic Light* and *Red Light Camera* signs. |

---

## Open Governance Questions

Before finalizing the v2 ontology schema, leadership and mapping stakeholders should resolve three governance decisions:

1. **Unofficial & Private-Property Signage:** Signs such as private-lot *Do Not Enter* text signs or *No Through Traffic* (where MUTCD specifies *Dead End*) appear frequently in street-level imagery. Should the catalog strictly enforce official government standards, or ingest unofficial signs that conform to standard visual specifications?
2. **Reference Code Architecture:** Current internal IDs are difficult to reference in documentation and bug triage. Should the ontology adopt:
   * Direct **U.S. MUTCD codes** (e.g., `R1-1`) as the global baseline?
   * **Country-specific codes** per region (e.g., `USR1-1`, `MXSR-6`, `UK601.1`, `IRE RUS 027`)?
   * A **unified internal prefix system** mapped to regional standards via metadata?
3. **Catalog Pruning Threshold:** What minimum capture volume justifies maintaining a dedicated regional sign icon versus routing edge cases to a general category?
