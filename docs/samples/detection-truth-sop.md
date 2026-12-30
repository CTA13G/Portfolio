---
id: detection-truth-sop
title: Detection Truth Annotation SOP
sidebar_label: Detection Truth SOP
sidebar_position: 7
description: Standard Operating Procedure for annotating ground-truth bounding boxes and polygons in street-level imagery using Lestrade.
---

# Detection Truth Annotation SOP

:::info Sample Context
* **Organization:** Uber (Computer Vision & Mapping Data Operations)
* **Author:** Corbin Anderson
* **Tooling:** Sirius & Lestrade Image Truth Environment
* **Purpose:** Generate ground-truth annotations in street-level imagery to train automated object detectors and evaluate model precision.
:::

## Overview

The **Detection Truth** workflow enables operators to draw tight **Bounding Boxes** or **Polygons** around target Objects of Interest in street-level imagery. These annotations serve as ground-truth training data and validation benchmarks for automated computer vision pipelines.

---

## Launching a Task

1. Open Google Chrome, navigate to **Sirius**, and sign in with your Uber OneLogin credentials.
2. Select **Dashboard** from the left-hand navigation menu.
3. Click the **LESTRADE** button inside the **Image Truth** environment to launch the annotation workspace and load a task.

---

## Workspace & Navigation

* **Navigation Pane:** Located in the lower-left corner of the workspace, showing a full-image thumbnail with a red viewport frame indicating your current zoom region.
* **Zoom & Pan:** Use the mouse scroll wheel to zoom in/out and hold <kbd>Left-Click</kbd> to pan across the image.
* **Image Stepping:** Click **NEXT** and **PREVIOUS** in the bottom-right corner (or use keyboard shortcuts) to move between frames in a task.

:::tip Systematic Scanning Strategy
To avoid missing distant or partially occluded objects, start at one edge of the frame and scan systematically back and forth across the entire image before advancing.
:::

---

## Annotation Procedures

### Precision Tolerance Standard
Draw every bounding box or polygon as tightly around the Object of Interest as possible without clipping edges or corners. Maintain a maximum **5-pixel buffer** between the outer edge of the object and the inner edge of the annotation boundary.

### Drawing a Bounding Box
1. <kbd>Left-Click</kbd> the first corner of the target Object of Interest.
2. Hold <kbd>Shift</kbd> + <kbd>Left-Click</kbd> the opposite diagonal corner.
3. Select the appropriate **Feature Type** from the pop-up menu.

### Drawing a Polygon
1. <kbd>Left-Click</kbd> along the perimeter to place vertices around the target object. Use as few vertices as possible to maintain clean geometry.
2. <kbd>Right-Click</kbd> to close the polygon shape.
3. Select the appropriate **Feature Type** from the pop-up menu.

### Verifying Feature Type Assignment
When a bounding box or polygon closes, the **Enter Feature Type** dialog appears automatically. Once selected, the shape changes color to match that feature class.

:::danger Color Verification Rule
If a bounding box or polygon does not change to the color assigned to the selected Feature Type, **delete the shape immediately and redraw it**. Uncolored shapes fail downstream ingestion.
:::

---

## Completing & Submitting a Task

1. Review all frames in the task using **PREVIOUS** and **NEXT** to confirm no target objects were missed.
2. Click **FINISH** (<kbd>Alt</kbd> + <kbd>Shift</kbd> + <kbd>N</kbd>) to save and submit the task.
3. If any frame contains zero annotations, Lestrade displays a verification prompt:
   * Click **GO BACK** to jump directly to the first unannotated frame and double-check for missed objects.
   * If you have already verified that the frame legitimately contains no Objects of Interest, proceed to save and load your next task.
