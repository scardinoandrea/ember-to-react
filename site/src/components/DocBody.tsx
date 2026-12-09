import { Link } from '@tanstack/react-router';
import type { ReactNode } from 'react';
import type { DocNode } from '../lib/content-types';
import { Heading } from './Anchor';
import { CodePair } from './CodePair';
import { CodeView } from './CodeView';
import { CopyButton } from './CopyButton';

function plain(nodes: DocNode[]): string {
  return nodes
    .map((n) => (n.k === 'text' ? n.v : 'c' in n && Array.isArray(n.c) ? plain(n.c) : ''))
    .join('');
}

/** Whitelist renderer: every node kind is listed; nothing renders raw HTML (architecture 3.5). */
export function renderNodes(nodes: DocNode[], pageId: string): ReactNode[] {
  return nodes.map((n, i) => renderNode(n, pageId, i));
}

function renderNode(n: DocNode, pageId: string, key: number): ReactNode {
  const kids = (c: DocNode[]) => renderNodes(c, pageId);
  switch (n.k) {
    case 'text':
      return n.v;
    case 'el': {
      if (n.tag === 'br') return <br key={key} />;
      const Tag = n.tag;
      return <Tag key={key}>{kids(n.c)}</Tag>;
    }
    case 'a':
      return n.page ? (
        <Link key={key} to="/docs/$pageId/" params={{ pageId: n.page }} hash={n.hash}>
          {kids(n.c)}
        </Link>
      ) : (
        <a key={key} href={n.href} rel="noopener noreferrer">
          {kids(n.c)}
        </a>
      );
    case 'h':
      return (
        <Heading key={key} depth={n.depth} id={n.id} path={`docs/${pageId}/`} label={plain(n.c)}>
          {kids(n.c)}
        </Heading>
      );
    case 'code':
      return (
        <div key={key} className="codeblock">
          <CodeView file={n.file} label={`Code: ${n.file.lang}`} />
          <CopyButton text={n.copy} />
        </div>
      );
    case 'pair':
      return <CodePair key={key} pair={n} pageId={pageId} />;
    case 'no11':
      return (
        <aside key={key} className="raised callout sketch no11" aria-labelledby="why-no-1-1">
          <div className="head">
            <span className="circle-glyph" aria-hidden="true">
              ≠
            </span>
            <Heading
              depth={2}
              id="why-no-1-1"
              path={`docs/${pageId}/`}
              label="Why there's no 1:1 mapping"
              className="label"
            >
              Why there&apos;s no 1:1 mapping
            </Heading>
          </div>
          {kids(n.c)}
        </aside>
      );
    case 'gotchas':
      return (
        <section key={key} className="gotchas-section" aria-labelledby="gotchas">
          <Heading
            depth={2}
            id="gotchas"
            path={`docs/${pageId}/`}
            label="Banana peels on the path"
            kicker="Watch your step"
          >
            Banana peels on the path <span aria-hidden="true">🍌</span>
          </Heading>
          <ol className="gotchas">
            {n.items.map((item, j) => (
              <li key={j}>{kids(item)}</li>
            ))}
          </ol>
        </section>
      );
  }
}
