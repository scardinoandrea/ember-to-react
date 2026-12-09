import { useReducer } from 'react';

export interface ToggleState {
  on: boolean;
  count: number;
}
export type ToggleAction = { type: 'toggle' } | { type: 'reset' };
export type ToggleReducer = (state: ToggleState, action: ToggleAction) => ToggleState;

export function toggleReducer(state: ToggleState, action: ToggleAction): ToggleState {
  if (action.type === 'reset') return { on: false, count: 0 };
  return { on: !state.on, count: state.count + 1 };
}

export function Toggle({ reducer = toggleReducer }: { reducer?: ToggleReducer }) {
  const [state, dispatch] = useReducer(reducer, { on: false, count: 0 });

  return (
    <>
      <button type="button" aria-pressed={state.on} onClick={() => dispatch({ type: 'toggle' })}>
        {state.on ? 'On' : 'Off'} ({state.count})
      </button>
      <button type="button" onClick={() => dispatch({ type: 'reset' })}>
        Reset
      </button>
    </>
  );
}
