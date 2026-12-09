import { useRef } from 'react';
import { SearchBox, type SearchBoxHandle } from './SearchBox';

export function Toolbar() {
  const search = useRef<SearchBoxHandle>(null);

  const clearAndFocus = () => {
    search.current?.clear();
    search.current?.focus();
  };

  return (
    <>
      <SearchBox ref={search} />
      <button type="button" onClick={clearAndFocus}>
        Clear and focus
      </button>
    </>
  );
}
