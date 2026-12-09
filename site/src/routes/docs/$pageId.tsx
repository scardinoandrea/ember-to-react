import { createFileRoute, notFound } from '@tanstack/react-router';
import { DocPage } from '../../components/DocPage';
import { loadPage } from '../../lib/content';

export const Route = createFileRoute('/docs/$pageId')({
  loader: async ({ params }) => {
    const page = await loadPage(params.pageId);
    if (!page) throw notFound();
    return page;
  },
  component: function DocRoute() {
    const page = Route.useLoaderData();
    return <DocPage page={page} />;
  },
});
