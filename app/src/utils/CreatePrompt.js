export default function createPrompt(prompt, paragraph, level) {
  let levelInstructions = "";

  switch(level) {
    case "Easy":
      levelInstructions = "Focus only on basic logical clarity and reasoning.";
      break;
    case "Medium":
      levelInstructions = "Focus on logical strength and clarity, noting subtle reasoning flaws.";
      break;
    case "Hard":
      levelInstructions = "Provide a detailed critique of the argument, identifying subtle reasoning flaws, inconsistencies, or gaps.";
      break;
  }

  return `Evaluate the logical strength of a single paragraph from a student's essay. Only comment on claims or reasoning within this paragraph. Ignore grammar, spelling, and style completely.

Essay prompt:
${prompt}

Paragraph:
${paragraph}

TASK:
- Score the paragraph (0-100) based on reasoning alone.
- Identify quotes that could be improved logically or might contain unclear or weak reasoning, and provide a short comment for each.
- Include at least one minor comment if reasoning is mostly strong.

${levelInstructions}

RULES:
- Do NOT rewrite the text.
- Be concise.

OUTPUT JSON:
{
  "score": number,
  "issues": [
    {
      "quote": "text in paragraph",
      "comment": "comments on quote"
    }
  ]
}`;
}