// Performance optimization utilities
import { lazy, Suspense } from 'react';

// Lazy loading utilities
export const createLazyComponent = (importFunc, fallback = null) => {
  const LazyComponent = lazy(importFunc);
  
  return (props) => (
    <Suspense fallback={fallback || <div className="animate-pulse bg-gray-200 dark:bg-gray-700 rounded h-32" />}>
      <LazyComponent {...props} />
    </Suspense>
  );
};

// Image lazy loading with intersection observer
export const useLazyImage = (src, options = {}) => {
  const [imageSrc, setImageSrc] = useState(null);
  const [isLoaded, setIsLoaded] = useState(false);
  const [isInView, setIsInView] = useState(false);
  const imgRef = useRef();

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsInView(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1, ...options }
    );

    if (imgRef.current) {
      observer.observe(imgRef.current);
    }

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (isInView && src) {
      const img = new Image();
      img.onload = () => {
        setImageSrc(src);
        setIsLoaded(true);
      };
      img.src = src;
    }
  }, [isInView, src]);

  return { imgRef, imageSrc, isLoaded, isInView };
};

// Debounce hook
export const useDebounce = (value, delay) => {
  const [debouncedValue, setDebouncedValue] = useState(value);

  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedValue(value);
    }, delay);

    return () => {
      clearTimeout(handler);
    };
  }, [value, delay]);

  return debouncedValue;
};

// Throttle hook
export const useThrottle = (value, delay) => {
  const [throttledValue, setThrottledValue] = useState(value);
  const lastExecuted = useRef(Date.now());

  useEffect(() => {
    if (Date.now() >= lastExecuted.current + delay) {
      lastExecuted.current = Date.now();
      setThrottledValue(value);
    } else {
      const timer = setTimeout(() => {
        lastExecuted.current = Date.now();
        setThrottledValue(value);
      }, delay - (Date.now() - lastExecuted.current));

      return () => clearTimeout(timer);
    }
  }, [value, delay]);

  return throttledValue;
};

// Memoization utilities
export const memoize = (fn) => {
  const cache = new Map();
  return (...args) => {
    const key = JSON.stringify(args);
    if (cache.has(key)) {
      return cache.get(key);
    }
    const result = fn(...args);
    cache.set(key, result);
    return result;
  };
};

// Virtual scrolling hook
export const useVirtualScroll = (items, itemHeight, containerHeight) => {
  const [scrollTop, setScrollTop] = useState(0);
  const [containerRef, setContainerRef] = useState(null);

  const visibleStart = Math.floor(scrollTop / itemHeight);
  const visibleEnd = Math.min(
    visibleStart + Math.ceil(containerHeight / itemHeight) + 1,
    items.length
  );

  const visibleItems = items.slice(visibleStart, visibleEnd);
  const totalHeight = items.length * itemHeight;
  const offsetY = visibleStart * itemHeight;

  const handleScroll = useCallback((e) => {
    setScrollTop(e.target.scrollTop);
  }, []);

  useEffect(() => {
    if (containerRef) {
      containerRef.addEventListener('scroll', handleScroll);
      return () => containerRef.removeEventListener('scroll', handleScroll);
    }
  }, [containerRef, handleScroll]);

  return {
    containerRef: setContainerRef,
    visibleItems,
    totalHeight,
    offsetY
  };
};

// Code splitting utilities
export const loadComponent = (importFunc) => {
  return importFunc().then(module => module.default);
};

// Preload components
export const preloadComponent = (importFunc) => {
  const componentPromise = importFunc();
  return componentPromise;
};

// Bundle analyzer helper
export const analyzeBundle = () => {
  // Bundle analysis available in development mode
  // Run: npm run build && npx vite-bundle-analyzer dist
};

// Performance monitoring
export const usePerformanceMonitor = () => {
  const [metrics, setMetrics] = useState({});

  useEffect(() => {
    if (typeof window !== 'undefined' && 'performance' in window) {
      const observer = new PerformanceObserver((list) => {
        const entries = list.getEntries();
        entries.forEach((entry) => {
          setMetrics(prev => ({
            ...prev,
            [entry.name]: entry.duration
          }));
        });
      });

      observer.observe({ entryTypes: ['measure', 'navigation'] });

      return () => observer.disconnect();
    }
  }, []);

  return metrics;
};

// Image optimization
export const optimizeImage = (src, width, height, quality = 80) => {
  if (src.includes('firebasestorage.googleapis.com')) {
    return `${src}&w=${width}&h=${height}&q=${quality}`;
  }
  return src;
};

// Lazy load images with placeholder
export const LazyImage = ({ 
  src, 
  alt, 
  width, 
  height, 
  className = '',
  placeholder = null,
  ...props 
}) => {
  const { imgRef, imageSrc, isLoaded, isInView } = useLazyImage(src);

  return (
    <div ref={imgRef} className={`relative ${className}`} {...props}>
      {!isLoaded && (
        <div className="absolute inset-0 bg-gray-200 dark:bg-gray-700 animate-pulse rounded">
          {placeholder}
        </div>
      )}
      {imageSrc && (
        <img
          src={optimizeImage(imageSrc, width, height)}
          alt={alt}
          width={width}
          height={height}
          className={`transition-opacity duration-300 ${isLoaded ? 'opacity-100' : 'opacity-0'}`}
          loading="lazy"
        />
      )}
    </div>
  );
};

// Intersection Observer hook
export const useIntersectionObserver = (options = {}) => {
  const [isIntersecting, setIsIntersecting] = useState(false);
  const [hasIntersected, setHasIntersected] = useState(false);
  const ref = useRef();

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsIntersecting(entry.isIntersecting);
        if (entry.isIntersecting && !hasIntersected) {
          setHasIntersected(true);
        }
      },
      { threshold: 0.1, ...options }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => observer.disconnect();
  }, [options, hasIntersected]);

  return [ref, isIntersecting, hasIntersected];
};

// Resource hints
export const addResourceHints = () => {
  if (typeof document !== 'undefined') {
    // Preconnect to external domains
    const domains = [
      'https://fonts.googleapis.com',
      'https://fonts.gstatic.com',
      'https://firebase.googleapis.com',
      'https://firestore.googleapis.com',
      'https://storage.googleapis.com'
    ];

    domains.forEach(domain => {
      const link = document.createElement('link');
      link.rel = 'preconnect';
      link.href = domain;
      link.crossOrigin = 'anonymous';
      document.head.appendChild(link);
    });

    // DNS prefetch for analytics
    const analyticsDomains = [
      'https://www.google-analytics.com',
      'https://www.googletagmanager.com'
    ];

    analyticsDomains.forEach(domain => {
      const link = document.createElement('link');
      link.rel = 'dns-prefetch';
      link.href = domain;
      document.head.appendChild(link);
    });
  }
};

// Service Worker registration
export const registerServiceWorker = () => {
  if ('serviceWorker' in navigator && process.env.NODE_ENV === 'production') {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('/sw.js')
        .then(registration => {
          // Service worker registered successfully
        })
        .catch(registrationError => {
          // Service worker registration failed
        });
    });
  }
};

// Performance optimization component
export const PerformanceOptimized = ({ 
  children, 
  fallback = null,
  threshold = 0.1 
}) => {
  const [ref, isIntersecting] = useIntersectionObserver({ threshold });

  return (
    <div ref={ref}>
      {isIntersecting ? children : fallback}
    </div>
  );
};

// Bundle size optimization
export const optimizeBundle = {
  // Tree shaking helpers
  importOnly: (module, exports) => {
    return exports.reduce((acc, exportName) => {
      acc[exportName] = module[exportName];
      return acc;
    }, {});
  },

  // Dynamic imports
  dynamicImport: (importFunc) => {
    return React.lazy(importFunc);
  },

  // Code splitting
  splitCode: (chunks) => {
    return chunks.map(chunk => React.lazy(() => import(chunk)));
  }
};

export default {
  createLazyComponent,
  useLazyImage,
  useDebounce,
  useThrottle,
  memoize,
  useVirtualScroll,
  loadComponent,
  preloadComponent,
  analyzeBundle,
  usePerformanceMonitor,
  optimizeImage,
  LazyImage,
  useIntersectionObserver,
  addResourceHints,
  registerServiceWorker,
  PerformanceOptimized,
  optimizeBundle
};
