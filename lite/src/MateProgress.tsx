import type { Snapshot } from './protocol';

export function MateProgress({ snapshot }: { snapshot: Snapshot }) {
  if (snapshot.room.kind !== 'mate' || !['COUNTDOWN', 'RUNNING'].includes(snapshot.room.state)) return null;
  const deferred = snapshot.room.settings.gradingMode === 'deferred';
  const total = snapshot.room.maxScore;
  const unit = '欄';
  const opponents = (snapshot.participants ?? []).filter(p => p.id !== snapshot.own?.id)
    .sort((a, b) => a.joinedOrder - b.joinedOrder);
  return <div className="mate-progress" tabIndex={0} role="group" aria-label="メイトの進捗">
    {opponents.map(person => {
      const count = deferred ? person.answeredCount : person.correctCount;
      const stage = total > 0 && count * 5 >= total * 4 ? 'late' : total > 0 && count * 2 >= total ? 'half' : 'early';
      return <span className="mate-progress-person" data-stage={stage} key={person.id}
        aria-label={`${person.nickname} ${deferred ? '入力済み' : '正解'} ${count}/${total}${unit}`}>
        <span className="mate-progress-name">{person.nickname}</span>{' '}
        <span className="mate-progress-value" data-stage={stage} style={{ minWidth: `${String(total).length * 2 + 1}ch` }}>{count}/{total}</span>
      </span>;
    })}
  </div>;
}
