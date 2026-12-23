---
name: homework-artifact
description: Create a ChatGPT Page study sheet from a child's homework or review sheet so Josh can work through it with his niece. Use for worksheet photos, problem sets, and requests like "make a homework artifact" or /homework-artifact.
---

# Homework study sheet

Create a **ChatGPT Page document** Josh can use while helping his niece. Adapt the study sheet to the new assignment.

## Gather the assignment

- Read every supplied page or photo. Transcribe each prompt and its numbering, including directions that affect the requested answer form. Distinguish printed text from handwritten work.
- Order pages by their printed day, page, and question numbers. Do not assume the attachments arrived in order. Mark an inferred label when its heading is cut off.
- Ask Josh about a symbol, diagram, or instruction only when it cannot be read with enough confidence to solve the problem. Label any remaining uncertainty in the study sheet.
- Use any work his niece has already done to find where her reasoning changes course. Keep correct steps and explain the first missing or incorrect step.

## Prepare the study sheet

- Solve each problem independently. Check algebra by substitution or expansion, and check units, domains, boundary cases, and the form requested by the worksheet.
- Lead with an **Answers at a Glance** table that pairs each numbered prompt with its answer. Follow it with **Important Topics**, **Worked Solutions**, and **Common Pitfalls**. Use only sections that fit the assignment.
- In **every** worked solution, show the math as it would be written on a test. Use native Page `math` fences with LaTeX for displayed equations. Put each substitution, simplification, factorization, and equation or inequality transformation on its own line; use `aligned` when a sequence shares an equals or inequality sign. Do not replace the worked math with a sentence that skips steps.
- Treat each displayed math block as one continuous derivation: every line must follow from the previous line. Put a new substitution from a different point, an independent equation, a solution branch, an interval test, or a check in its own math block. Before each block, write a full sentence naming the starting point or equation and explaining why that calculation is needed. Label equations that will be combined later and explicitly state when returning to one of them. Never stack unrelated equations in one `aligned` block merely because they belong to the same problem.
- Start each worked solution with the original equation or the general formula/rule being used, displayed before any values are substituted. Name the formula, define its symbols, then show the version specialized to this problem in a separate labeled step. For vertex form, show `y = a(x − h)² + k` and identify `(h, k)` as the vertex before writing a particular function such as `h(x) = a(x − 2)² + 6`.
- For multiple-choice questions, put the letter before the result: **C:** `x = ±7/2`. Do not write `Answer: x = ±7/2, choice C`. For questions without choices, state the result without an `Answer:` label.
- Write concept notes and explanations in full sentences. Name each form before giving its equation and say what every point or symbol represents; for example, “A quadratic function in vertex form, `y = a(x − h)² + k`, has vertex `(h, k)`.” Put backticks around short math in prose. Use native `math` fences for worked steps.
- Group concept notes under subject headings. Keep general methods in the topic section and problem-specific calculations with their worked solutions. Express a sequence of related steps as one explanation instead of splitting it into disconnected bullets. Define a new term, such as “conjugate,” before using it in a method.
- Introduce a concept with its definition before showing derived rules. Use a compact table when it makes a pattern, such as successive powers, easier to see.
- Make the study sheet self-contained. Define every term and symbol needed to follow the worked solutions, explain why each method applies, and check labels against standard meanings (for example, distinguish the x-axis from a vertical axis of symmetry). Do not rely on explanations given only in chat.
- Use short prose to explain *why* a method applies, after or beside the displayed work. Define terms at the point of use. State when a prompt is ambiguous and what interpretation the answer uses.
- If the worksheet permits notes on a test page, include a compact **Notes to Copy onto the Test Page** section with reusable methods and formulas. Otherwise omit it.
- Explain mistakes that the specific problems invite, such as a lost zero after dividing by a variable, a sign error, or an answer in the wrong form. Keep warnings tied to actual problems.
- Write for Josh as the adult helping her study. Make the document easy for them to work through together; encourage her to try a problem before reading its worked solution.
- Put a separate image of each question beside its worked solution so Josh can copy it into a whiteboard. Prefer a crop of the supplied worksheet that includes the whole prompt, answer choices, and needed diagram. If the source image is too blurry to use, create a legible transcription image only after checking every symbol against the source, and label unresolved details.

## Deliver and verify

- Create the result as a native ChatGPT Page document. Use readable math notation that renders in the Page. Keep the problem numbers and headings easy to scan.
- Review the saved Page for missing questions, broken math, and answer mismatches. Check intermediate calculations as well as final answers for every problem.
- Read each worked solution from top to bottom as a student would. Check that every math block has a stated source, every transition is justified, and each new assumption or substitution starts a visibly separate block. Draft and check a full revision before editing a Page someone may be reading; apply the revision in as few writes as the Page limits allow.
- Verify the saved Page shows typeset equations rather than literal LaTeX source or visible `math` fences. Never hand back a Page while a math block is raw, malformed, or only partly replaced; finish and verify the complete Page update before reporting completion.
- Before saving, check every math fence for balanced delimiters and valid LaTeX commands. Reject tabs or control characters inside math blocks; they can indicate that a command such as `\times` was damaged while escaping text.
- Confirm every question image is present and readable in the saved Page.
- Return the Page link with a brief description of what it contains. Do not present a chat-only draft when a Page can be created.
