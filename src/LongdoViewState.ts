import { useState } from 'react';
import { useObservedMapViewState } from '@mapconductor/js-sdk-react/internal';
import {
  LongdoViewState,
  type LongdoViewStateInterface,
  type LongdoViewStateParams,
} from '@mapconductor/js-for-longdo/state';

// The view state itself lives in @mapconductor/js-for-longdo, shared with
// vue-for-longdo. Only the React hook stays here.
export { LongdoViewState };
export type { LongdoViewStateInterface, LongdoViewStateParams };

export function useLongdoViewState(params: LongdoViewStateParams = {}): LongdoViewStateInterface {
  const [state] = useState(() => new LongdoViewState(params));
  useObservedMapViewState(state);
  return state;
}
