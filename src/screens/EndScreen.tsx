import Buddy from '../components/Buddy';
import ScoreSummary from '../components/ScoreSummary';
import Stars from '../components/Stars';
import type { Copy } from '../i18n';
import type { Outcome } from '../round';
import { allClean, type Summary } from '../score';

type EndScreenProps = {
  labels: Copy;
  summary: Summary;
  outcomes: Outcome[];
  onAgain: () => void;
  onHome: () => void;
};

export default function EndScreen({
  labels,
  summary,
  outcomes,
  onAgain,
  onHome,
}: EndScreenProps) {
  const perfect = outcomes.length
    ? outcomes.every((outcome) => outcome === 'correct')
    : allClean(summary);
  return (
    <main className="page">
      <div className="column">
        <Buddy name={perfect ? 'bird' : 'rabbit'} />
        {outcomes.length > 0 ? <Stars outcomes={outcomes} big /> : null}
        <h1>{perfect ? labels.wellDone : labels.allDone}</h1>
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
