import { Link, useRouterState } from '@tanstack/react-router';
import { useEffect, useRef } from 'react';
import { Sidebar } from './Sidebar';
import { TitleBar } from './Window';

/** Below 1024 px the sidebar (and below 600 px the main nav) live in this modal drawer. */
export function NavDrawer({ onClose }: { onClose: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const first = useRef(pathname);

  useEffect(() => {
    const d = dialog.current;
    d?.showModal();
    d?.addEventListener('close', onClose);
    return () => d?.removeEventListener('close', onClose);
  }, [onClose]);

  // Close after navigating.
  useEffect(() => {
    if (pathname !== first.current) dialog.current?.close();
  }, [pathname]);

  return (
    <dialog ref={dialog} className="drawer window" aria-label="Sections menu">
      <TitleBar title="sections">
        <button
          type="button"
          className="btn sm rps-x"
          aria-label="Close menu"
          onClick={() => dialog.current?.close()}
        >
          ✕
        </button>
      </TitleBar>
      <div className="drawer-body">
        <nav aria-label="Main" className="drawer-main">
          <Link to="/">Home</Link>
          <Link to="/docs/">Docs</Link>
          <Link to="/translator/">Translator</Link>
          <Link to="/about/">About</Link>
        </nav>
        <Sidebar idPrefix="dr" />
      </div>
    </dialog>
  );
}
