import { Toggle, toggleReducer, type ToggleReducer } from './Toggle';

const limited: ToggleReducer = (state, action) => {
  if (action.type === 'toggle' && state.count >= 3) return state;
  return toggleReducer(state, action);
};

export function LimitedToggle() {
  return <Toggle reducer={limited} />;
}
