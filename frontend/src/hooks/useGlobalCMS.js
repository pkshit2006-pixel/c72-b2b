import { useState, useEffect } from 'react';
import { getGlobalLayout } from '../api/cmsApi';

let cachedGlobalData = null;
let globalDataPromise = null;

export default function useGlobalCMS() {
  const [data, setData] = useState(cachedGlobalData);
  const [loading, setLoading] = useState(!cachedGlobalData);

  useEffect(() => {
    if (cachedGlobalData) {
      setData(cachedGlobalData);
      setLoading(false);
      return;
    }

    if (!globalDataPromise) {
      globalDataPromise = getGlobalLayout().then(res => {
        cachedGlobalData = res;
        return res;
      }).catch(err => {
        console.error("Failed to fetch global CMS layout", err);
        return null;
      });
    }

    globalDataPromise.then(res => {
      setData(res);
      setLoading(false);
    });
  }, []);

  return { globalData: data, loading };
}
