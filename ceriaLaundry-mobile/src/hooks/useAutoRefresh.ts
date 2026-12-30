import { useCallback, useRef } from 'react';
import { useFocusEffect } from '@react-navigation/native';

export function useAutoRefresh(refresh: () => unknown, delay = 5000) {
  const latest = useRef(refresh);
  latest.current = refresh;

  useFocusEffect(
    useCallback(() => {
      let busy = false;
      const timer = setInterval(async () => {
        if (busy) return;
        busy = true;
        try {
          await latest.current();
        } catch {
          // diam saja, dicoba lagi 5 detik kemudian
        } finally {
          busy = false;
        }
      }, delay);
      return () => clearInterval(timer);
    }, [delay])
  );
}