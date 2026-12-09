import { queryOptions, useSuspenseQuery, type QueryClient } from '@tanstack/react-query';
import { createRootRouteWithContext, createRoute } from '@tanstack/react-router';

type Project = { id: string; title: string };

const rootRoute = createRootRouteWithContext<{ queryClient: QueryClient }>()();

const projectQuery = (id: string) =>
  queryOptions({
    queryKey: ['project', id],
    queryFn: async ({ signal }): Promise<Project> => {
      const res = await fetch(`/api/projects/${id}`, { signal });
      return (await res.json()) as Project;
    },
  });

export const projectRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: 'projects/$projectId',
  loader: ({ context, params }) =>
    context.queryClient.ensureQueryData(projectQuery(params.projectId)),
  component: function ProjectPage() {
    const { projectId } = projectRoute.useParams();
    const { data } = useSuspenseQuery(projectQuery(projectId));
    return <h1>{data.title}</h1>;
  },
});
