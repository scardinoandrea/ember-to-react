import { createFileRoute, Link } from '@tanstack/react-router';
import { CodeView } from '../components/CodeView';
import { CopyButton } from '../components/CopyButton';
import { Ticked } from '../components/MappingTable';
import { useTitle } from '../lib/use-title';
import { loadExamples } from '../lib/content';
import { DocLayout } from '../components/DocPage';

function Examples() {
  useTitle('Examples');
  const examples = Route.useLoaderData();
  return (
    <DocLayout>
      <article className="sheet margin" aria-labelledby="ex-h1">
        <p className="label">Reference</p>
        <h1 id="ex-h1">Example snippets</h1>
        <p className="summary">
          Small inputs to try the translator with. Each copy button copies the snippet with the
          right prompt in front.
        </p>
        {examples.map((e) => (
          <section key={e.slug} className="section-gap example" aria-labelledby={`ex-${e.slug}`}>
            <h2 id={`ex-${e.slug}`} tabIndex={-1}>
              <Ticked text={e.title} />
            </h2>
            <p className="lcd muted">
              {e.direction === 'ember-to-react' ? 'Ember → React' : 'React → Ember'} · {e.file.name}
            </p>
            <div className="codeblock">
              <CodeView file={e.file} label={`Example: ${e.file.name}`} />
            </div>
            <p className="pair-foot">
              <CopyButton text={e.prompt} label="Copy snippet + prompt" />
              <CopyButton text={e.copy} label="Copy snippet only" className="btn ghost sm" />
              <Link to="/docs/$pageId/" params={{ pageId: e.page }}>
                Related docs page
              </Link>
            </p>
          </section>
        ))}
      </article>
    </DocLayout>
  );
}

export const Route = createFileRoute('/examples')({
  loader: () => loadExamples(),
  component: Examples,
});
