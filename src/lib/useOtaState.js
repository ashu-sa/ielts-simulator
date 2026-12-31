import { useEffect, useState } from 'react';
import { getOtaState, subscribeOta } from './ota.js';

export function useOtaState() {
  const [state, setState] = useState(getOtaState);
  useEffect(() => subscribeOta(setState), []);
  return state;
}
