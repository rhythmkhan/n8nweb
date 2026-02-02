import React, { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { useScrollContext } from './ScrollContext';

const ScrollToTop: React.FC = () => {
  const location = useLocation();
  const { scrollContainerRef } = useScrollContext();

  useEffect(() => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollTo(0, 0);
    }
  }, [location.pathname, scrollContainerRef]);

  return null;
};

export default ScrollToTop;
