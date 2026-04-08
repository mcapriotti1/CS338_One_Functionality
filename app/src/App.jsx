import { useState } from "react";
import PromptInput from "./components/PromptInput";
import EssayInput from "./components/EssayInput";
import EssayViewer from "./components/EssayViewer";
import createPrompt from "./utils/CreatePrompt";
import Selector from "./components/Selector";
import "./App.css";


const demoFeedbacks = {
  "sample1": [
    {
      "score": 45,
      "issues": [
          {
              "quote": "World War I happened because countries were fighting over colonies and stuff.",
              "comment": "This statement is an oversimplification. The causes of World War I are complex and include militarism, alliances, imperialism, nationalism, and the assassination of Archduke Franz Ferdinand."
          },
          {
              "quote": "They all wanted more land and resources.",
              "comment": "This is a vague claim. It would be stronger to specify which countries were involved in territorial disputes or how these desires for expansion contributed directly to the outbreak of war."
          },
          {
              "quote": "Since everyone was mad, war just happened.",
              "comment": "The reasoning here is weak and lacks depth. It's essential to explore what specific events led countries into a state of anger or animosity that escalated towards conflict."
          },
          {
              "quote": "Leaders probably couldn’t stop it.",
              "comment": "This statement implies inevitability without providing evidence. It would be more logical to discuss the role leaders played and how their decisions contributed to or could have prevented war, if not for certain triggers."
          },
          {
              "quote": "By 1914, it all got out of hand.",
              "comment": "This is a minor comment as there's some logical clarity in the statement. However, explaining what 'out of hand' means and how events escalated to this point would strengthen reasoning."
          }
      ]
    },
    {
        "score": 65,
        "issues": [
            {
                "quote": "World War I also started because of alliances and other confusing agreements.",
                "comment": "This statement is too vague. Specify which treaties or pacts contributed to the war."
            },
            {
                "quote": "Countries promised to help each other, which made problems bigger.",
                "comment": "The reasoning here lacks specificity and clarity about how these promises escalated tensions. Consider elaborating on this point with examples of alliances that directly led to the war."
            },
            {
                "quote": "The assassination of some important guy in 1914 made everything explode.",
                "comment": "This is an oversimplification and lacks depth. The role of Archduke Franz Ferdinand's assassination should be explained more thoroughly, including how it acted as a catalyst within the existing tensions."
            },
            {
                "quote": "All these tensions together meant that war was bound to happen.",
                "comment": "This is an assertion without clear evidence. Provide specific examples of escalating events or decisions made by leaders due to alliances and assassinations leading directly to the outbreak of war."
            },
            {
                "quote": "Leaders didn't really know what else to do.",
                "comment": "This statement is weak in reasoning. It's important to analyze specific actions or decisions made by leaders that contributed to starting World War I, rather than suggesting indecision."
            }
        ]
      }
  ],
  "sample2": [
    {
        "score": 65,
        "issues": [
            {
                "quote": "Economic competition between the European powers directly caused World War I.",
                "comment": "This statement is an oversimplification. While economic factors played a role in tensions leading up to WWI, they were not the sole cause."
            },
            {
                "quote": "Because countries wanted more colonies, they competed for land and resources.",
                "comment": "The desire for colonies is mentioned as a reason but lacks specificity. It's important to note that imperialism was one of several factors contributing to the war."
            },
            {
                "quote": "This competition made nations angry at each other, and therefore war happened.",
                "comment": "The reasoning here is weak as it directly links economic competition with anger leading to war without considering diplomatic relations or alliances that also played a significant role in the outbreak of WWI."
            },
            {
                "quote": "Since everyone wanted more colonies, fighting was unavoidable.",
                "comment": "This is an oversimplified and deterministic view. It ignores other complex factors such as nationalism, militarism, alliances, and the assassination of Archduke Franz Ferdinand."
            },
            {
                "quote": "By 1914, tensions were high, so the war started.",
                "comment": "This statement implies causation without explaining how these specific tensions led to a declaration of war. It's important to discuss events like the July Crisis and alliance systems."
            }
        ]
    },
    {
        "score": 85,
        "issues": [
            {
                "quote": "Germany, Britain, France, Austria-Hungary, and Russia were bound by treaties that obligated them to support each other in conflict.",
                "comment": "This statement is generally accurate but lacks specificity about which alliances existed. It would be beneficial to mention the Triple Entente (France, Britain, Russia) and the Central Powers (Germany, Austria-Hungary)."
            },
            {
                "quote": "This created a situation where a localized incident could trigger a continent-wide war.",
                "comment": "The reasoning here is clear but slightly oversimplified. It would be more accurate to say that the alliances made it possible for conflicts between individual countries to escalate into a larger conflict."
            },
            {
                "quote": "Combined with economic and political rivalries, these alliances made a large-scale war almost inevitable.",
                "comment": "This statement is logical but could be improved by providing specific examples of the economic and political tensions that contributed to the outbreak of World War I."
            }
        ]
    }
  ],
  "sample3": [
    {
      "score": 85,
      "issues": [
          {
              "quote": "Economic competition between the European powers contributed to World War I, though it was not the sole cause.",
              "comment": "This statement is logically sound as it acknowledges economic factors without claiming they were the only reason for WWI."
          },
          {
              "quote": "Countries sought colonies and resources to strengthen their economies and global influence.",
              "comment": "The reasoning here implies a direct link between colonialism, resource acquisition, and economic competition leading to war. It could be improved by specifying how exactly these factors increased tensions."
          },
          {
              "quote": "This competition created mistrust and rivalries between nations.",
              "comment": "The reasoning is clear but lacks specific examples or evidence of the nature of this 'mistrust' that escalated to warfare. It would be stronger with concrete instances."
          },
          {
              "quote": "These tensions alone did not guarantee war, they made leaders more likely to consider military solutions.",
              "comment": "This is a logical conclusion but could benefit from acknowledging other contributing factors that might have influenced the decision for conflict beyond economic competition."
          },
          {
              "quote": "By 1914, these economic pressures combined with other factors, creating an environment where conflict became possible.",
              "comment": "This statement is strong as it recognizes a multitude of contributing elements. However, specifying what 'other factors' are would enhance the clarity and strength of this reasoning."
          }
      ]
  },
  {
      "score": 85,
      "issues": [
          {
              "quote": "Germany, Britain, France, Austria-Hungary, and Russia were bound by treaties that obligated them to support each other in conflict.",
              "comment": "This statement is generally accurate but lacks specificity about which alliances existed. It would be beneficial to mention the Triple Entente (France, Britain, Russia) and the Central Powers (Germany, Austria-Hungary)."
          },
          {
              "quote": "This created a situation where a localized incident could trigger a continent-wide war.",
              "comment": "The reasoning here is clear but slightly oversimplified. It would be more accurate to say that the alliances made it possible for conflicts between individual countries to escalate into a larger conflict."
          },
          {
              "quote": "Combined with economic and political rivalries, these alliances made a large-scale war almost inevitable.",
              "comment": "This statement is logical but could be improved by providing specific examples of the economic and political tensions that contributed to the outbreak of World War I."
          }
      ]
  }
  ]
};

const paragraphSchema = {
  type: "object",
  properties: {
    score: { type: "number" },
    issues: {
      type: "array",
      items: {
        type: "object",
        properties: {
          quote: { type: "string" },
          comment: { type: "string" }
        },
        required: ["quote", "comment"]
      }
    }
  },
  required: ["score", "issues"]
};

function App() {
  const [prompt, setPrompt] = useState("");
  const [essay, setEssay] = useState("");
  const [feedbacks, setFeedbacks] = useState([]);
  const [loading, setLoading] = useState(false);
  const [level, setLevel] = useState("Medium");

  const paragraphs = essay.split("\n").filter(p => p.trim() !== "");

  async function evaluateAll() {
    setLoading(true);
    setFeedbacks([]);

    for (let i = 0; i < paragraphs.length; i++) {
      await evaluateParagraph(paragraphs[i], i);
    }

    setLoading(false);
  }

  async function evaluateParagraph(paragraph, index, evalLevel  = level) {
    console.log(level);
    try {
      const res = await fetch("http://localhost:11434/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          model: "phi3",
          prompt: createPrompt(prompt, paragraph, evalLevel),
          format: paragraphSchema,
          options: { temperature: 0 },
          stream: false
        })
      });

      const data = await res.json();
      const parsed = JSON.parse(data.response);

      console.log(parsed);

      setFeedbacks(prev => {
        const copy = [...prev];
        copy[index] = parsed;
        return copy;
      });

    } catch {
      setFeedbacks(prev => {
        const copy = [...prev];
        copy[index] = { score: "Error", issues: [] };
        return copy;
      });
    }
  }

  function getDemoKey(essay) {
    const firstLine = essay.split("\n")[0].trim().toLowerCase();

    console.log(firstLine)

    if (firstLine.includes("world war i happened because countries were fighting")) return "sample1";
    if (firstLine.includes("economic competition between the european powers directly caused world war i")) return "sample2";
    if (firstLine.includes("economic competition between the european powers contributed to world war i")) return "sample3";

    return null;
  }

  function fillDemoFeedback() {
    const key = getDemoKey(essay);

    if (!key || !demoFeedbacks[key]) {
      alert("No demo feedback available for this essay.");
      return;
    }

    setFeedbacks(demoFeedbacks[key]);
  }

  return (
    <div className="app">
      <h2>Essay Reasoning Feedback</h2>

      <PromptInput prompt={prompt} setPrompt={setPrompt} />
      <Selector level={level} setLevel={setLevel} />
      <EssayInput essay={essay} setEssay={setEssay}/>

      <button onClick={evaluateAll} disabled={loading}>
        {loading ? "Evaluating ..." : "Evaluate All"}
      </button>

      <EssayViewer paragraphs={paragraphs} feedbacks={feedbacks} />

      <button onClick={fillDemoFeedback}>
        Fill Demo Feedback
      </button>

    </div>
  );
}

export default App;