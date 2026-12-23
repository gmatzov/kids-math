import type { Copy } from '../i18n';
import type { Summary } from '../score';

type ScoreSummaryProps = {
  labels: Copy;
  summary: Summary;
};

export default function ScoreSummary({ labels, summary }: ScoreSummaryProps) {
  return (
    <div className="score">
      <p>
        <span>{labels.correct}</span>
        <strong>{labels.correctOf(summary.correct, summary.entered)}</strong>
      </p>
      <p>
        <span>{labels.pictureHint}</span>
        <strong>{summary.pictureHints}</strong>
      </p>
      <p>
        <span>{labels.answerShown}</span>
        <strong>{summary.revealed}</strong>
      </p>
    </div>
  );
}
