import { Link } from '@tanstack/react-router';
import { useEffect, useRef, useState } from 'react';
import type { PairNode, Variant, VariantGroup } from '../lib/content-types';
import { announce } from '../lib/live';
import { setVariant, useVariant, type Group } from '../lib/prefs';
import { absoluteUrl } from '../lib/site';
import { CodeView, selectContents } from './CodeView';
import { CopyButton } from './CopyButton';
import { LinkIcon } from './Icons';
import { VariantTabs } from './VariantTabs';

const GROUP_LABEL: Record<Group, string> = {
  syntax: 'Ember file format',
  data: 'Ember Data style',
  compiler: 'React Compiler',
};

function useSide(group: VariantGroup, variants: Variant[]): Variant | undefined {
  const chosen = useVariant(group ?? 'syntax');
  if (!group) return variants[0];
  return variants.find((v) => v.key === chosen) ?? variants[0];
}

function Side({
  side,
  pairId,
  group,
  variants,
  compilerNote,
}: {
  side: 'ember' | 'react';
  pairId: string;
  group: VariantGroup;
  variants: Variant[];
  compilerNote?: string;
}) {
  const current = useSide(group, variants);
  const [expanded, setExpanded] = useState(false);
  const firstPre = useRef<HTMLPreElement>(null);
  if (!current) return null;
  const panelId = `p-${pairId}-${side}`;
  const sideLabel = side === 'ember' ? 'EMBER' : 'REACT';
  const lineCount = current.files.reduce((n, f) => n + f.lines.length, 0);
  const select = (key: string) => {
    if (!group) return;
    setVariant(group, key);
    const v = variants.find((x) => x.key === key);
    if (v) announce(`Showing ${v.label} everywhere`);
  };
  return (
    <figure className={`codewin ${side}`} aria-labelledby={`cap-${pairId}-${side}`}>
      <div className="titlebar">
        <span className="side">
          <span aria-hidden="true">{side === 'ember' ? '■' : '◆'}</span>
          {sideLabel}
        </span>
        <span className="fname">{current.files.map((f) => f.name).join(' + ')}</span>
        <span className="tb-spacer" />
        {group && variants.length > 1 && (
          <VariantTabs
            label={GROUP_LABEL[group]}
            prefix={group === 'compiler' ? 'Compiler' : undefined}
            variants={variants}
            selected={current.key}
            onSelect={select}
            idPrefix={`t-${pairId}-${side}`}
            panelId={panelId}
          />
        )}
        <CopyButton text={current.copy} onFail={() => selectContents(firstPre.current)} />
      </div>
      <div
        id={panelId}
        {...(group && variants.length > 1
          ? { role: 'tabpanel', 'aria-labelledby': `t-${pairId}-${side}-${current.key}` }
          : {})}
        className="panel"
      >
        {current.files.map((f, i) => (
          <div key={f.name} className="filewrap">
            {current.files.length > 1 && <div className="subfile">{f.name}</div>}
            <CodeView
              ref={i === 0 ? firstPre : undefined}
              file={f}
              label={`${side === 'ember' ? 'Ember' : 'React'} code: ${f.name}`}
              expanded={expanded}
            />
          </div>
        ))}
        {lineCount > 30 && (
          <button
            type="button"
            className="btn ghost sm showall"
            onClick={() => setExpanded((x) => !x)}
          >
            {expanded ? 'Collapse' : `Show all ${lineCount} lines`}
          </button>
        )}
        {side === 'react' && compilerNote && current.key === 'with' && (
          <p className="compiler-note">{compilerNote}</p>
        )}
      </div>
      <figcaption className="sr-only" id={`cap-${pairId}-${side}`}>
        {side === 'ember' ? 'Ember' : 'React'} ({current.label || current.files[0]?.name})
      </figcaption>
    </figure>
  );
}

export function CodePair({ pair, pageId }: { pair: PairNode; pageId: string }) {
  const emberVariant = useSide(pair.ember.group, pair.ember.variants);
  const reactVariant = useSide(pair.react.group, pair.react.variants);
  const [popover, setPopover] = useState(false);
  const popRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!popover) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setPopover(false);
    };
    document.addEventListener('keydown', onKey);
    const t = setTimeout(() => setPopover(false), 8000);
    return () => {
      document.removeEventListener('keydown', onKey);
      clearTimeout(t);
    };
  }, [popover]);

  const anchor = `code-${pair.id}`;
  return (
    <div className="pair" id={anchor} tabIndex={-1}>
      <div className="pair-grid">
        <Side
          side="ember"
          pairId={pair.id}
          group={pair.ember.group}
          variants={pair.ember.variants}
        />
        <Side
          side="react"
          pairId={pair.id}
          group={pair.react.group}
          variants={pair.react.variants}
          compilerNote={pair.compilerNote}
        />
      </div>
      <div className="pair-foot">
        <span className="muted">Try in Claude:</span>
        {emberVariant && (
          <CopyButton
            className="btn ghost sm"
            icon={false}
            text={emberVariant.prompt}
            label="Ember → React"
            copiedLabel="Copied — paste into Claude"
            onCopied={() => setPopover(true)}
          />
        )}
        {reactVariant && (
          <CopyButton
            className="btn ghost sm"
            icon={false}
            text={reactVariant.prompt}
            label="React → Ember"
            copiedLabel="Copied — paste into Claude"
            onCopied={() => setPopover(true)}
          />
        )}
        <CopyButton
          className="btn ghost sm"
          icon={false}
          text={absoluteUrl(`docs/${pageId}/`, anchor)}
          label="Copy link"
          copiedLabel="Link copied"
        >
          <LinkIcon />
        </CopyButton>
        {popover && (
          <div className="popover raised" ref={popRef} role="status">
            <strong>Copied — paste into Claude.</strong>
            <br />
            Don&apos;t have the plugin?{' '}
            <Link to="/translator/" hash="get-the-plugin">
              Get it →
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
