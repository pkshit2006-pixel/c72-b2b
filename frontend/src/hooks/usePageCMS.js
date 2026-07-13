import { useState, useEffect } from 'react';
import { getPageBySlug } from '../api/cmsApi';

export default function usePageCMS(slug) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let isMounted = true;
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setLoading(true);
    
    getPageBySlug(slug)
      .then(res => {
        if (isMounted) {
          setData(res);
          setLoading(false);
        }
      })
      .catch(err => {
        if (isMounted) {
          console.error(`Failed to fetch CMS page: ${slug}`, err);
          setError(err);
          setLoading(false);
        }
      });
      
    return () => { isMounted = false; };
  }, [slug]);

  return { cmsData: data, loading, error };
}
