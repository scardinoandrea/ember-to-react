type Build = { id: number; name: string; failed: boolean };

export function BuildList({ builds }: { builds: Build[] }) {
  return (
    <ul>
      {builds.map((build) => (
        <li key={build.id}>
          {build.name}
          {build.failed && <strong> failed</strong>}
        </li>
      ))}
    </ul>
  );
}
