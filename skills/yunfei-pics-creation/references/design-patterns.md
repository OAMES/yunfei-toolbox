# Design patterns from the annotated examples

The preferred references are **example1.pptx, slide 4** and **example2.pptx, slide 2**. Both speaker notes designate these slides as the goal. Use them as two related figure styles, selected by the scientific story.

| Reference | What the user marked | What to carry forward |
| --- | --- | --- |
| Example 1, slides 1–2 | Unsatisfactory, with slide 2 a resize | Both are dense and give comparable visual weight to inputs, model internals and outputs. The later resize retains the same composition. |
| Example 1, slide 3 | Acceptable starting point | The editable draft uses coherent groups and aligned evidence, with colored panel bars and boxes. The goal version simplifies the palette and places more informative evidence beside the model. |
| Example 1, slide 4 | Goal | Use the structured method layout, restrained palette and short input-to-output paths. This slide is a single embedded PNG, so derive the layout and rebuild its components as editable objects. |
| Example 2, slide 1 | Acceptable starting point | The hero and paired evidence rows give the figure a strong structure. The generic interaction icons and text boxes give the correction less concrete evidence. |
| Example 2, slide 2 | Goal | Use the robot action as the focal point, show what changed with a linked close-up and aligned views, and use real frames across the right-hand interaction and bottom evidence strip. The PPTX contains native text, shapes and freeforms alongside individual images. |

## Method and architecture figure

Use this arrangement when the reader needs to understand the inputs, mechanism and outputs. The preferred example has a narrow left input column, the widest center model column and a right column for behavior. The correction data strip spans the bottom. For a similar four-part layout, the reference reads visually as **(a), (b), (d)** across the top and **(c)** below because the correction data strip feeds the method and links to test-time steering. Follow the approved reading order for the new figure.

- **Input column.** Stack compact modules with a short label and a real frame or slightly offset filmstrip. Use a small icon and arrow only where they clarify the source, transformation or modality. A data composition inset earns its space when it adds verified information.
- **Model column.** Put context at the top, shared processing below and outputs at the bottom. Keep one clean flow direction where possible. Reuse role colors for related token rows, arrows and outputs. Show a sequence or selected window with a real filmstrip, a native selection outline and sparse notation. Give the central mechanism the largest area.
- **Behavior column.** Show an operator or an input feeding the prompt view when relevant. For each capability, pair the original and resulting frames at matched scale. Use a short, editable prompt or action label during the transition and a small marker for the observed change.
- **Spanning evidence strip.** When a data generation step or another supporting mechanism needs its own panel, use equal-width examples with a shared, compact legend. Keep trajectories, endpoints, failure marks and forks as editable shapes. Separate panels with restrained bands, light borders and white gutters.

**Visual system.** Example 1 slide 4 has no native font metadata. Its visible lettering is consistent with a bold traditional serif for headings and short italic quotes or notation. Times New Roman is a close starting point supported by the actual text in the editable slide 3. Use dark slate blue for the method, muted teal for robot state or actions and warm brown for corrections. Representative sampled swatches from the goal PNG are blue `#40558A`, cool wash `#E8EDF6`, border blue `#B7C3DB`, teal `#447D78`, teal wash `#EDF4F2` and warm wash `#F7EDE2`. Exact lettering and palette may be adapted to the new deck and paper. Keep nested modules pale and lightweight, with the highest contrast on content and flow.

## Photo-led teaser and qualitative evidence figure

Use this arrangement when the contribution is best understood from a real action or side-by-side result. The preferred example has three top zones, with prompts on the left, a central hero with a linked inset and the interaction story on the right. Full-width qualitative evidence sits below.

- **Prompt inputs.** Use small light-neutral blocks and concise labels. Show an ego camera inset only when the perspective matters. Put a few genuine language examples next to comparable visual prompts. Align and crop photo strips to keep the action visible.
- **Central hero and inset.** Feature one action photograph or a faithfully sourced cutout. Add one editable outlined region and leader to a separate magnified crop. Use matched before/after views for a measurable change and label the cause and observed effect. Place the method name and one-line explanation where they support the focal action. Keep the photo larger than the explanatory text stack.
- **Interaction evidence.** Use a compact operator–camera loop only where it explains the interaction, followed by real outcome frames. In the goal slide, the motion-correction sequence has three frames with a local tilt cue. The video-revisit sequence uses selected timestamps, a target highlight and a matching robot placement frame. Color the routes by meaning and label the distinction in text.
- **Paired evidence grid.** Arrange tasks in columns or blocks, using consistent thumbnail widths within each block. Label the two rows once, then align the human prompt and robot execution vertically for each step. Use thin horizontal rules and small task-family bars to connect the grid to the rest of the figure. Highlight the point of comparison with sparse editable marks.

**Visual system.** In example 2 slide 2, the editable panel headings are bold italic Times New Roman at about 25 pt and panel letters about 19 pt on an 18.75-inch-wide slide. Georgia supplies the main wordmark, task names and evidence subheads. Helvetica Neue supplies most UI, step and row labels, often around 11–17 pt on that canvas. The larger wordmark reads as the feature title, and the italic task titles sit above the smaller sans-serif stage labels. Scale by the figure's placed width and check the actual manuscript export. Use available, visually close fonts when needed and recheck text fit.

| Role | PowerPoint color from example 2 slide 2 |
| --- | --- |
| Primary type | `#213733` |
| Secondary type | `#485D55` |
| Method name and action emphasis | `#145B51`, `#146B5F` |
| Secondary actions or before state | `#52789E` |
| Motion correction | `#965130` |
| Quiet stage and panel fills | `#F3F6F5`, `#EBF1ED` |

## Shared figure decisions

- Start with the claim and pick the smallest number of panels that show it. Both examples place scientific evidence next to the text or diagram that interprets it.
- Align headings, image edges, repeated arrow origins and caption baselines. Use small, consistent gutters within a sequence and wider gaps between panel roles.
- Use a limited, role-based palette that recurs throughout the figure. Convey differences using words, position, line style or shape along with color.
- Match comparable frames in angle, crop and magnification when the material allows. Keep enough context for the point of comparison. Use a callout, an inset or a single crop change when the reader needs help locating it.
- Keep the main hierarchy distinct at paper scale. If labels shrink too far, shorten text, remove a low-value thumbnail, or discuss a layout change. A figure's nominal PowerPoint point size is relative to its canvas and export scale.
