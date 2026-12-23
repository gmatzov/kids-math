import Buddy from '../components/Buddy';
import ScoreSummary from '../components/ScoreSummary';
import type { Copy } from '../i18n';
import { allClean, type Summary } from '../score';

type EndScreenProps = {
  labels: Copy;
  summary: Summary;
  onAgain: () => void;
  onHome: () => void;
};

export default function EndScreen({
  labels,
  summary,
  onAgain,
  onHome,
}: EndScreenProps) {
  return (
    <main className="page">
      <div className="column">
        <Buddy name={allClean(summary) ? 'bird' : 'rabbit'} />
        <h1>{labels.allDone}</h1>
        <ScoreSummary labels={labels} summary={summary} />
        <p className="fun">{labels.fun}</p>
        <button type="button" className="go" onClick={onAgain}>
          {labels.again}
        </button>
        <button type="button" className="stop" onClick={onHome}>
          {labels.home}
        </button>
      </div>
    </main>
  );
}
