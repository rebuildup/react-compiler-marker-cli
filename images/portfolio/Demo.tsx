import { useState } from "react";

export function ScoreBadge({ score }: { score: number }) {
  const label = score >= 80 ? "Great" : "Keep going";
  return (
    <span className="badge">
      {label}: {score}
    </span>
  );
}

interface DraftProps {
  title: string;
  body: string;
}

export function DraftEditor(props: DraftProps) {
  const [saved, setSaved] = useState(false);

  // Mutating props violates the React Compiler rules.
  props.title = props.title.trim();

  return (
    <form>
      <h3>{props.title}</h3>
      <p>{props.body}</p>
      <button type="button" onClick={() => setSaved(true)}>
        {saved ? "Saved" : "Save draft"}
      </button>
    </form>
  );
}
