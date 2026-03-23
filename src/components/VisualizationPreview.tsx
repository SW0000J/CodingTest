import type { VisualizationKind } from "../types";

interface VisualizationPreviewProps {
  kind: VisualizationKind;
}

export function VisualizationPreview({ kind }: VisualizationPreviewProps) {
  if (kind === "graph") {
    return (
      <div className="visual graph-visual">
        <span className="node active">1</span>
        <span className="node">2</span>
        <span className="node active">3</span>
        <span className="node">4</span>
        <span className="edge edge-a" />
        <span className="edge edge-b" />
        <span className="edge edge-c" />
      </div>
    );
  }

  if (kind === "timeline") {
    return (
      <div className="visual timeline-visual">
        <div className="timeline-step filled">dp[0]</div>
        <div className="timeline-step filled">dp[1]</div>
        <div className="timeline-step active">dp[2]</div>
        <div className="timeline-step">dp[3]</div>
      </div>
    );
  }

  return (
    <div className="visual array-visual">
      <div className="array-cell active">2</div>
      <div className="array-cell">5</div>
      <div className="array-cell focus">7</div>
      <div className="array-cell">9</div>
      <div className="pointer left">L</div>
      <div className="pointer right">R</div>
    </div>
  );
}
