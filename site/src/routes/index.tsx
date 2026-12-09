import { createFileRoute, Link } from '@tanstack/react-router';
import { TitleBar } from '../components/Window';
import { manifest, orderedPageIds, pluginVersionLabel } from '../lib/content';
import { useTitle } from '../lib/use-title';

function Home() {
  useTitle();
  const sections = manifest.sections;
  return (
    <div className="home">
      <div className="hero">
        <p className="label">A field notebook for Ember developers</p>
        <h1>
          Learn{' '}
          <span className="star" aria-hidden="true">
            ✨
          </span>
          React
          <span className="star" aria-hidden="true">
            ✨
          </span>{' '}
          by mapping it to <span className="hl">the Ember you know</span>
        </h1>
        <p>
          Every page starts from an Ember Octane idea (<code>@tracked</code>,{' '}
          <code>{'{{yield}}'}</code>, a <code>restartable</code> task) and shows its React 19
          counterpart side by side, including where there is no 1:1 match.
        </p>
      </div>

      <div className="entry-grid">
        <article className="window entry sketch" aria-labelledby="e-docs">
          <TitleBar
            title={`docs/ · ${sections.length} sections · ${orderedPageIds.length} pages`}
            tone="sage"
          />
          <div className="body">
            <p className="label">Learn</p>
            <h2 id="e-docs">The docs</h2>
            <p>
              Ember concept → React concept, with code pairs, match stamps and the gotchas you would
              hit while porting.
            </p>
            <ul>
              <li>Templates, args and blocks</li>
              <li>State, effects and services</li>
              <li>Ember Data → TanStack Query, tasks, routing</li>
            </ul>
            <Link to="/docs/$pageId/" params={{ pageId: 'mental-model' }} className="btn primary">
              Start here <span aria-hidden="true">→</span>
            </Link>
          </div>
        </article>
        <article className="window entry sketch" aria-labelledby="e-translator">
          <TitleBar title={`plugin · ${pluginVersionLabel}`} tone="sky" />
          <div className="body">
            <p className="label">Translate</p>
            <h2 id="e-translator">The translator</h2>
            <p>
              A Claude plugin that converts a pasted snippet Ember ⇄ React and explains every step
              with links back to these docs.
            </p>
            <ul>
              <li>Claude Code and Cowork</li>
              <li>
                Runs in <strong>your</strong> Claude: the site never sees your code
              </li>
            </ul>
            <Link to="/translator/" className="btn">
              Get the plugin <span aria-hidden="true">→</span>
            </Link>
          </div>
        </article>
      </div>
    </div>
  );
}

export const Route = createFileRoute('/')({ component: Home });
