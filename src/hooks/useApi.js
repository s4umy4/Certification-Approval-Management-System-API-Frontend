import { useCallback, useEffect, useState } from 'react';

/**
 * Loads data from the API and always shows what is in the database.
 *   const { data, error, loading, reload, setData } = useApi(() => certifications.get(id), [id]);
 */
export default function useApi(load, deps) {
  const [state, setState] = useState({ data: null, error: null, loading: true });
  const [version, setVersion] = useState(0);

  useEffect(() => {
    let ignore = false;
    setState((s) => ({ ...s, loading: true }));
    load()
      .then((res) => { if (!ignore) setState({ data: res.data, error: null, loading: false }); })
      .catch((err) => { if (!ignore) setState({ data: null, error: err, loading: false }); });
    return () => { ignore = true; };
  }, [...deps, version]); // eslint-disable-line react-hooks/exhaustive-deps

  const reload = useCallback(() => setVersion((v) => v + 1), []);
  const setData = useCallback((data) => setState({ data, error: null, loading: false }), []);
  return { ...state, reload, setData };
}
