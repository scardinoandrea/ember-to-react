import { createFileRoute, Link } from '@tanstack/react-router';
import { Heading } from '../components/Anchor';
import { BASE_PATH_FONTS, FONTS } from '../lib/fonts';
import { REPO_URL } from '../lib/site';
import { useTitle } from '../lib/use-title';

const PATH = 'about/';

function About() {
  useTitle('About and privacy');
  return (
    <article className="sheet narrow" aria-labelledby="about-h1">
      <p className="label">About</p>
      <h1 id="about-h1">About and privacy</h1>
      <p className="summary">
        A free, open-source guide for Ember Octane developers learning React 19 with TypeScript,
        TanStack Query and TanStack Router. It maps what you already know to its React counterpart
        and says plainly where nothing maps.
      </p>

      <section className="section-gap" aria-labelledby="privacy">
        <Heading depth={2} id="privacy" path={PATH} label="Privacy">
          Privacy
        </Heading>
        <ul>
          <li>The site is static files. There is no backend, no account and no analytics.</li>
          <li>
            It makes no requests to other sites: fonts, search index and code are served from this
            site.
          </li>
          <li>
            It never receives your code. The <Link to="/translator/">translator</Link> runs in your
            own Claude, under your own data settings.
          </li>
          <li>
            Don't paste proprietary code or secrets into any AI tool. If you pasted a secret, it is
            already sent: rotate it.
          </li>
          <li>
            Your theme and Ember syntax choice are kept in this browser's local storage. Clear site
            data to remove them.
          </li>
        </ul>
      </section>

      <section className="section-gap" aria-labelledby="licences">
        <Heading depth={2} id="licences" path={PATH} label="Sources and licences">
          Sources and licences
        </Heading>
        <p>
          Prose and code samples are original and released under the{' '}
          <a href={`${REPO_URL}/blob/main/LICENSE`}>MIT licence</a>. Each page links the official
          Ember, React and TanStack docs it builds on.
        </p>
        <p>Fonts, self-hosted under the SIL Open Font License 1.1:</p>
        <ul>
          {FONTS.map((f) => (
            <li key={f.dir}>
              {f.name}, {f.credit} (<a href={`${BASE_PATH_FONTS}${f.dir}/OFL.txt`}>licence</a>)
            </li>
          ))}
        </ul>
      </section>

      <section className="section-gap" aria-labelledby="not-affiliated">
        <Heading depth={2} id="not-affiliated" path={PATH} label="Not affiliated">
          Not affiliated
        </Heading>
        <p>
          ember-to-react is an independent project. It is not affiliated with or endorsed by the
          Ember.js or React projects, Meta, TanStack or Anthropic. Names are used only to describe
          what the guide covers.
        </p>
      </section>

      <section className="section-gap" aria-labelledby="contributing">
        <Heading depth={2} id="contributing" path={PATH} label="Contributing">
          Contributing and issues
        </Heading>
        <p>
          Found a mistake or a missing mapping? Open an issue on <a href={REPO_URL}>GitHub</a>; the
          footer link on every page fills in which page you were on. Please never include
          proprietary code.
        </p>
      </section>
    </article>
  );
}

export const Route = createFileRoute('/about')({ component: About });
