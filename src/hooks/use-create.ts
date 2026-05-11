import * as React from 'react';

export function useCreate(fn) {
  const hasBeenCalled = React.useRef(false);
  if (hasBeenCalled.current === false) {
    fn();
    hasBeenCalled.current = true;
  }
}
