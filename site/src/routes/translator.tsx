import { createFileRoute, Link } from '@tanstack/react-router';
import { Heading } from '../components/Anchor';
import { Command } from '../components/Command';
import { CopyButton } from '../components/CopyButton';
import { FolderTabs } from '../components/FolderTabs';
import { ShieldIcon } from '../components/Icons';
import { Ticked } from '../components/MappingTable';
import { TitleBar } from '../components/Window';
import { loadExamples, pluginVersionLabel } from '../lib/content';
import { CHANGELOG_URL, REPO_URL, SITE_URL } from '../lib/site';
import { useTitle } from '../lib/use-title';

const PATH = 'translator/';
const PROMPT_E2R = '/ember-to-react:translate Translate this Ember snippet to React:';
const PROMPT_R2E = '/ember-to-react:translate Translate this React snippet to Ember Octane:';
// Placeholders until the plugin ships (design 10.2 Q5): shown with a PLACEHOLDER tag.
const CMD_MARKETPLACE = '/plugin marketplace add scardinoandrea/ember-to-react';
const CMD_INSTALL = '/plugin install ember-to-react@ember-to-react';

function Placeholder() {
  return <span className="ph">placeholder</span>;
}

function Translator() {
  useTitle('Translator');
  const examples = Route.useLoaderData();
  const starters = examples.filter((e) => e.starter);

  return (
    <article className="sheet translator" aria-labelledby="tr-h1">
      <p className="label">Translator plugin</p>
      <h1 id="tr-h1">Translate a snippet, then follow the links</h1>
      <p className="meta">
        <span className="chip lcd">
          Plugin {pluginVersionLabel} · <a href={CHANGELOG_URL}>Changelog</a> ·{' '}
          <a href={REPO_URL}>Source</a>
        </span>
      </p>
      <p className="summary">
        The ember-to-react plugin teaches Claude to translate Ember Octane ⇄ React 19 snippets and
        to explain each mapping in 3–6 bullets, each linking to a section of these docs.
      </p>

      <section className="section-gap" aria-labelledby="what-it-does">
        <Heading depth={2} id="what-it-does" path={PATH} label="What it does">
          What it does
        </Heading>
        <ul>
          <li>Detects the direction from the snippet: Ember → React, or React → Ember.</li>
          <li>
            Writes React 19 + TypeScript (TanStack Query and Router where data or routing is
            involved), or Ember Octane <code>.gts</code> going the other way.
          </li>
          <li>Explains the mapping in 3–6 bullets, each linking to the exact docs section.</li>
          <li>Says so when there is no 1:1 match, instead of inventing one.</li>
        </ul>
        <p>
          It is a skill plus a command: it only runs when you call{' '}
          <code>/ember-to-react:translate</code>, and it never browses the web or edits your files.
        </p>
      </section>

      <section className="section-gap" aria-labelledby="get-the-plugin">
        <Heading depth={2} id="get-the-plugin" path={PATH} label="Get the plugin">
          Get the plugin
        </Heading>
        <FolderTabs
          label="Claude surface"
          tabs={[
            {
              id: 'get-the-plugin-claude-code',
              label: 'Claude Code',
              panel: (
                <ol>
                  <li>
                    Add the marketplace <Placeholder />
                    <Command text={CMD_MARKETPLACE} />
                  </li>
                  <li>
                    Install the plugin <Placeholder />
                    <Command text={CMD_INSTALL} />
                  </li>
                  <li>
                    Check it worked: run <code>/ember-to-react:translate</code> on a small snippet
                    and see that the answer ends with links into these docs.
                  </li>
                </ol>
              ),
            },
            {
              id: 'get-the-plugin-cowork',
              label: 'Cowork (desktop)',
              panel: (
                <ol>
                  <li>
                    In Cowork, open the plugin settings and add a marketplace from Git{' '}
                    <Placeholder />
                    <Command text={`${REPO_URL}.git`} />
                  </li>
                  <li>
                    Install <strong>ember-to-react</strong> from that marketplace <Placeholder />
                  </li>
                  <li>
                    Check it worked: start a task, translate a small snippet and look for the doc
                    links.
                  </li>
                </ol>
              ),
            },
          ]}
        />
      </section>

      <section className="section-gap" aria-labelledby="how-to-use">
        <Heading depth={2} id="how-to-use" path={PATH} label="How to use it">
          How to use it
        </Heading>
        <p>Start your message with the command, then paste the snippet in a code fence.</p>
        <p className="label">Ember → React</p>
        <Command text={PROMPT_E2R} />
        <p className="label">React → Ember</p>
        <Command text={PROMPT_R2E} />
        <p>
          Keep snippets small: up to <strong>150 lines or 8,000 characters</strong>. One component,
          route or task at a time works best. Larger input is refused with a hint to split it.
        </p>
      </section>

      <section className="section-gap" aria-labelledby="to-docs">
        <Heading depth={2} id="to-docs" path={PATH} label="From translation to docs">
          From translation to docs
        </Heading>
        <div className="resp-wrap">
          <div className="window resp" role="group" aria-label="Example Claude response">
            <TitleBar title="Claude: example response" tone="sky" />
            <div className="body resp-body">
              <div className="inset bubble">
                <span className="lcd muted">You</span>
                <pre tabIndex={0} aria-label="Example prompt" translate="no">
                  <code>
                    {`// translate to React
class Counter extends Component {
  @tracked count = 0;
  increment = () => this.count++;
}`}
                  </code>
                </pre>
              </div>
              <div className="row">
                <span className="anno" aria-hidden="true">
                  1
                </span>
                <span className="lcd muted">Detected: Ember → React</span>
              </div>
              <div className="row">
                <span className="anno" aria-hidden="true">
                  2
                </span>
                <figure className="codewin react">
                  <div className="titlebar">
                    <span className="side">
                      <span aria-hidden="true">◆</span>REACT
                    </span>
                    <span className="fname">Counter.tsx</span>
                  </div>
                  <pre tabIndex={0} aria-label="Example answer: Counter.tsx" translate="no">
                    <code>
                      <span className="t-kw">const</span> [count, setCount] ={' '}
                      <span className="t-fn">useState</span>(<span className="t-num">0</span>);
                      {'\n'}
                      <span className="t-kw">const</span> increment = () =&gt;{' '}
                      <span className="t-fn">setCount</span>((c) =&gt; c +{' '}
                      <span className="t-num">1</span>);
                    </code>
                  </pre>
                  <figcaption className="sr-only">React (.tsx)</figcaption>
                </figure>
              </div>
              <div className="row">
                <span className="anno" aria-hidden="true">
                  3
                </span>
                <ul>
                  <li>
                    <Link
                      to="/docs/$pageId/"
                      params={{ pageId: 'tracked-to-usestate' }}
                      hash="mapping"
                    >
                      <code>@tracked count</code> → <code>useState</code>
                    </Link>
                    : setting state re-runs the component; there is no property-level tracking.
                  </li>
                  <li>
                    <Link to="/docs/$pageId/" params={{ pageId: 'events' }}>
                      Arrow-function action → event handler
                    </Link>
                    : no <code>@action</code> needed; closures capture the latest state setter.
                  </li>
                  <li>
                    <Link
                      to="/docs/$pageId/"
                      params={{ pageId: 'tracked-to-usestate' }}
                      hash="updates"
                    >
                      <code>this.count++</code> → updater function
                    </Link>
                    : use <code>setCount(c =&gt; c + 1)</code> so quick clicks don't read a stale
                    value.
                  </li>
                </ul>
              </div>
              <div className="row">
                <span className="anno" aria-hidden="true">
                  4
                </span>
                <p className="disclaimer">
                  AI-generated translation. Review it before use; the linked docs cover edge cases.
                </p>
              </div>
            </div>
          </div>
          <ol className="raised anno-list" aria-label="Parts of the response">
            <li>
              <span className="anno" aria-hidden="true">
                1
              </span>
              <span>
                <strong>Direction</strong> it detected.
              </span>
            </li>
            <li>
              <span className="anno" aria-hidden="true">
                2
              </span>
              <span>
                <strong>Code</strong>: React 19 + TypeScript (or <code>.gts</code> for React →
                Ember).
              </span>
            </li>
            <li>
              <span className="anno" aria-hidden="true">
                3
              </span>
              <span>
                <strong>3–6 bullets</strong>, each a link into these docs.
              </span>
            </li>
            <li>
              <span className="anno" aria-hidden="true">
                4
              </span>
              <span>
                <strong>Disclaimer.</strong> Links only ever point to{' '}
                <code>…/ember-to-react/docs/…</code>.
              </span>
            </li>
          </ol>
        </div>
      </section>

      <section className="section-gap" aria-labelledby="try-it">
        <Heading depth={2} id="try-it" path={PATH} label="Try it">
          Try it: starter snippets
        </Heading>
        <div className="starters">
          {starters.map((e) => (
            <div key={e.slug} className="raised starter">
              <span className="lcd">
                {e.direction === 'ember-to-react' ? 'Ember → React' : 'React → Ember'}
              </span>
              <p>
                <Ticked text={e.title} />
              </p>
              <CopyButton text={e.prompt} label="Copy snippet + prompt" />
              <Link to="/examples/" hash={`ex-${e.slug}`} className="small">
                See the snippet
              </Link>
            </div>
          ))}
        </div>
      </section>

      <aside className="raised callout sketch" aria-labelledby="privacy">
        <div className="head">
          <span className="circle-glyph" aria-hidden="true">
            <ShieldIcon />
          </span>
          <h2 className="label" id="privacy" tabIndex={-1}>
            Privacy and safe setup
          </h2>
        </div>
        <p>
          This site has no backend and never receives your code. Translations run in{' '}
          <strong>your</strong> Claude under <strong>your</strong> data settings, so don't paste
          proprietary code or secrets (a pasted secret is already sent: rotate it). Run the
          translator from an empty folder, without auto-approve or broad allow rules. It only links
          to <code>{SITE_URL.replace('https://', '')}docs/…</code>; don't click anything else in its
          output.
        </p>
      </aside>
    </article>
  );
}

export const Route = createFileRoute('/translator')({
  loader: () => loadExamples(),
  component: Translator,
});
