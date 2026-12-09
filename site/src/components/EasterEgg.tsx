// rock-paper-scissors.exe (design 4 #15, architecture 3.7). Lazy chunk. No storage, no network.
// Closes only through the X button: Esc and backdrop clicks are ignored on purpose.
import { useEffect, useRef, useState } from 'react';
import { TitleBar } from './Window';

type Move = 'rock' | 'paper' | 'scissors';
const MOVES: Move[] = ['rock', 'paper', 'scissors'];
const BEATS: Record<Move, Move> = { rock: 'scissors', paper: 'rock', scissors: 'paper' };
const NAME: Record<Move, string> = { rock: 'Rock', paper: 'Paper', scissors: 'Scissors' };

function Sketch({ move, className }: { move: Move; className: string }) {
  return (
    <svg className={className} viewBox="0 0 64 64" aria-hidden="true" focusable="false">
      <g
        filter="url(#rps-sketch)"
        fill="none"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {move === 'rock' && (
          <>
            <path
              strokeWidth="2.6"
              d="M8 47 L12 33 Q14 28 19 25 L27 18 Q30 16 34 16 L44 18 Q48 19 50 23 L56 35 Q57 39 55 42 L51 48 Q49 51 45 51 L14 51 Q9 51 8 47 Z"
            />
            <path
              strokeWidth="1.2"
              opacity=".55"
              d="M10 46 L14 34 L21 26 L28 19 L43 19 L49 25 L54 36 L50 47 L44 50"
            />
            <path strokeWidth="1.8" d="M8 51 L58 51" />
            <path strokeWidth="1.8" d="M30 18 L33 27 L28 34 M33 27 L40 29" />
            <path strokeWidth="1.5" d="M42 44 L48 38 M38 49 L49 39 M46 49 L53 42" />
          </>
        )}
        {move === 'paper' && (
          <>
            <path
              strokeWidth="2.6"
              d="M15 10 C24 9 34 10 43 9 L52 18 C51 30 51 42 51 55 C39 56 27 55 15 56 C16 41 14 25 15 10 Z"
            />
            <path strokeWidth="2.2" d="M43 9 C43 13 43 16 44 19 C47 19 50 18 52 18" />
            <path
              strokeWidth="1.5"
              d="M22 25 C29 24 37 26 45 25 M22 32 C30 33 37 31 45 32 M22 39 C29 38 37 40 45 39 M22 46 C28 45 35 47 41 46"
            />
            <path strokeWidth="1.2" opacity=".6" d="M20 13 C21 26 19 40 20 53" />
          </>
        )}
        {move === 'scissors' && (
          <>
            <path
              strokeWidth="2.6"
              d="M17 45 C11 45 9 52 13 56 C17 60 25 58 25 52 C25 47 21 45 17 45 Z"
            />
            <path
              strokeWidth="2.6"
              d="M46 45 C52 44 55 51 51 55 C47 59 39 58 39 52 C39 47 42 45 46 45 Z"
            />
            <path strokeWidth="2.4" d="M23 47 L41 11 C43 9 45 10 44 13 L28 49" />
            <path strokeWidth="2.4" d="M41 47 L22 11 C20 9 18 10 19 13 L36 49" />
            <circle cx="32" cy="31" r="1.8" fill="currentColor" strokeWidth="1" />
          </>
        )}
      </g>
    </svg>
  );
}

function randomMove(): Move {
  return MOVES[Math.floor(Math.random() * MOVES.length)] ?? 'rock';
}

export default function EasterEgg({ onClose }: { onClose: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [you, setYou] = useState<Move | null>(null);
  const [nb, setNb] = useState<Move | null>(null);
  const [round, setRound] = useState(0);
  const [score, setScore] = useState({ you: 0, nb: 0 });
  const [result, setResult] = useState('');

  useEffect(() => {
    const d = dialog.current;
    if (!d) return;
    d.showModal();
    const block = (e: Event) => e.preventDefault();
    d.addEventListener('cancel', block);
    return () => d.removeEventListener('cancel', block);
  }, []);

  const play = (move: Move) => {
    const pick = randomMove();
    setYou(move);
    setNb(pick);
    setRound((r) => r + 1);
    if (move === pick) setResult(`Both picked ${NAME[move]}. It's a draw.`);
    else if (BEATS[move] === pick) {
      setResult(`${NAME[move]} beats ${NAME[pick]}. You win!`);
      setScore((s) => ({ ...s, you: s.you + 1 }));
    } else {
      setResult(`${NAME[pick]} beats ${NAME[move]}. The notebook wins.`);
      setScore((s) => ({ ...s, nb: s.nb + 1 }));
    }
  };

  const close = () => {
    dialog.current?.close();
    onClose();
  };

  return (
    <dialog ref={dialog} className="rps window" aria-labelledby="rps-title">
      <svg width="0" height="0" className="svg-defs" aria-hidden="true" focusable="false">
        <filter id="rps-sketch" x="-10%" y="-10%" width="120%" height="120%">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.035"
            numOctaves="2"
            seed="7"
            result="n"
          />
          <feDisplacementMap
            in="SourceGraphic"
            in2="n"
            scale="2.2"
            xChannelSelector="R"
            yChannelSelector="G"
          />
        </filter>
      </svg>
      <TitleBar title="rock-paper-scissors.exe">
        <button type="button" className="btn sm rps-x" aria-label="Close game" onClick={close}>
          ✕
        </button>
      </TitleBar>
      <div className="rps-body">
        <h2 id="rps-title">Rock, Paper, Scissors</h2>
        <p className="muted">You found the secret! Beat the notebook.</p>
        <div className="rps-arena" aria-hidden="true">
          <div>
            <span className="lcd">you</span>
            <span className={`rps-hand${round ? ' pop' : ''}`} key={`y${round}`}>
              {you ? <Sketch move={you} className="rps-big" /> : '?'}
            </span>
          </div>
          <span className="rps-vs">vs</span>
          <div>
            <span className="lcd">notebook</span>
            <span className={`rps-hand${round ? ' pop' : ''}`} key={`n${round}`}>
              {nb ? <Sketch move={nb} className="rps-big" /> : '?'}
            </span>
          </div>
        </div>
        <div className="rps-picks" role="group" aria-label="Your move">
          {MOVES.map((m) => (
            <button key={m} type="button" className="btn rps-pick" onClick={() => play(m)}>
              <Sketch move={m} className="rps-ico" />
              {NAME[m]}
            </button>
          ))}
        </div>
        <p className="rps-result" aria-live="polite">
          {result}
        </p>
        <p className="lcd muted">
          You {score.you} · Notebook {score.nb}
        </p>
      </div>
    </dialog>
  );
}
