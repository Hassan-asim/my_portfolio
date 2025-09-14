// Responsive design utilities and breakpoints
export const breakpoints = {
  xs: '320px',
  sm: '640px',
  md: '768px',
  lg: '1024px',
  xl: '1280px',
  '2xl': '1536px'
};

export const deviceTypes = {
  mobile: 'mobile',
  tablet: 'tablet',
  desktop: 'desktop'
};

// Detect current device type
export const getDeviceType = () => {
  if (typeof window === 'undefined') return deviceTypes.desktop;
  
  const width = window.innerWidth;
  if (width < 768) return deviceTypes.mobile;
  if (width < 1024) return deviceTypes.tablet;
  return deviceTypes.desktop;
};

// Check if current viewport matches breakpoint
export const isBreakpoint = (breakpoint) => {
  if (typeof window === 'undefined') return false;
  
  const width = window.innerWidth;
  const breakpointWidth = parseInt(breakpoints[breakpoint]);
  return width >= breakpointWidth;
};

// Get responsive classes based on device type
export const getResponsiveClasses = (classes) => {
  const deviceType = getDeviceType();
  
  const responsiveClasses = {
    mobile: classes.mobile || classes.base || '',
    tablet: classes.tablet || classes.mobile || classes.base || '',
    desktop: classes.desktop || classes.tablet || classes.mobile || classes.base || ''
  };
  
  return responsiveClasses[deviceType];
};

// Responsive spacing utilities
export const getResponsiveSpacing = (spacing) => {
  const deviceType = getDeviceType();
  
  const responsiveSpacing = {
    mobile: spacing.mobile || spacing.sm || spacing.base || '4',
    tablet: spacing.tablet || spacing.md || spacing.sm || spacing.base || '6',
    desktop: spacing.desktop || spacing.lg || spacing.md || spacing.sm || spacing.base || '8'
  };
  
  return responsiveSpacing[deviceType];
};

// Responsive text sizes
export const getResponsiveTextSize = (sizes) => {
  const deviceType = getDeviceType();
  
  const responsiveSizes = {
    mobile: sizes.mobile || sizes.sm || sizes.base || 'text-sm',
    tablet: sizes.tablet || sizes.md || sizes.sm || sizes.base || 'text-base',
    desktop: sizes.desktop || sizes.lg || sizes.md || sizes.sm || sizes.base || 'text-lg'
  };
  
  return responsiveSizes[deviceType];
};

// Responsive grid columns
export const getResponsiveGridCols = (cols) => {
  const deviceType = getDeviceType();
  
  const responsiveCols = {
    mobile: cols.mobile || cols.sm || cols.base || 'grid-cols-1',
    tablet: cols.tablet || cols.md || cols.sm || cols.base || 'grid-cols-2',
    desktop: cols.desktop || cols.lg || cols.md || cols.sm || cols.base || 'grid-cols-3'
  };
  
  return responsiveCols[deviceType];
};

// Responsive image sizes
export const getResponsiveImageSize = (sizes) => {
  const deviceType = getDeviceType();
  
  const responsiveSizes = {
    mobile: sizes.mobile || sizes.sm || sizes.base || 'w-full h-48',
    tablet: sizes.tablet || sizes.md || sizes.sm || sizes.base || 'w-full h-56',
    desktop: sizes.desktop || sizes.lg || sizes.md || sizes.sm || sizes.base || 'w-full h-64'
  };
  
  return responsiveSizes[deviceType];
};

// Responsive padding utilities
export const getResponsivePadding = (padding) => {
  const deviceType = getDeviceType();
  
  const responsivePadding = {
    mobile: padding.mobile || padding.sm || padding.base || 'p-4',
    tablet: padding.tablet || padding.md || padding.sm || padding.base || 'p-6',
    desktop: padding.desktop || padding.lg || padding.md || padding.sm || padding.base || 'p-8'
  };
  
  return responsivePadding[deviceType];
};

// Responsive margin utilities
export const getResponsiveMargin = (margin) => {
  const deviceType = getDeviceType();
  
  const responsiveMargin = {
    mobile: margin.mobile || margin.sm || margin.base || 'm-2',
    tablet: margin.tablet || margin.md || margin.sm || margin.base || 'm-4',
    desktop: margin.desktop || margin.lg || margin.md || margin.sm || margin.base || 'm-6'
  };
  
  return responsiveMargin[deviceType];
};

// Responsive container max-widths
export const getResponsiveContainer = (containers) => {
  const deviceType = getDeviceType();
  
  const responsiveContainers = {
    mobile: containers.mobile || containers.sm || containers.base || 'max-w-full',
    tablet: containers.tablet || containers.md || containers.sm || containers.base || 'max-w-4xl',
    desktop: containers.desktop || containers.lg || containers.md || containers.sm || containers.base || 'max-w-6xl'
  };
  
  return responsiveContainers[deviceType];
};

// Hook for responsive values
export const useResponsive = () => {
  const [deviceType, setDeviceType] = useState(getDeviceType());
  const [isMobile, setIsMobile] = useState(deviceType === deviceTypes.mobile);
  const [isTablet, setIsTablet] = useState(deviceType === deviceTypes.tablet);
  const [isDesktop, setIsDesktop] = useState(deviceType === deviceTypes.desktop);

  useEffect(() => {
    const handleResize = () => {
      const newDeviceType = getDeviceType();
      setDeviceType(newDeviceType);
      setIsMobile(newDeviceType === deviceTypes.mobile);
      setIsTablet(newDeviceType === deviceTypes.tablet);
      setIsDesktop(newDeviceType === deviceTypes.desktop);
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return {
    deviceType,
    isMobile,
    isTablet,
    isDesktop,
    getResponsiveClasses,
    getResponsiveSpacing,
    getResponsiveTextSize,
    getResponsiveGridCols,
    getResponsiveImageSize,
    getResponsivePadding,
    getResponsiveMargin,
    getResponsiveContainer
  };
};

// Responsive component wrapper
export const ResponsiveWrapper = ({ 
  children, 
  mobile = {}, 
  tablet = {}, 
  desktop = {},
  className = ''
}) => {
  const { deviceType } = useResponsive();
  
  const getDeviceProps = () => {
    switch (deviceType) {
      case deviceTypes.mobile:
        return mobile;
      case deviceTypes.tablet:
        return tablet;
      case deviceTypes.desktop:
        return desktop;
      default:
        return desktop;
    }
  };

  const deviceProps = getDeviceProps();
  
  return (
    <div className={`${className} ${deviceProps.className || ''}`} {...deviceProps}>
      {children}
    </div>
  );
};

// Responsive image component
export const ResponsiveImage = ({ 
  src, 
  alt, 
  mobile = {}, 
  tablet = {}, 
  desktop = {},
  className = ''
}) => {
  const { getResponsiveImageSize } = useResponsive();
  
  const imageClasses = getResponsiveImageSize({
    mobile: mobile.className,
    tablet: tablet.className,
    desktop: desktop.className
  });

  return (
    <img
      src={src}
      alt={alt}
      className={`${imageClasses} ${className}`}
      loading="lazy"
    />
  );
};

// Responsive text component
export const ResponsiveText = ({ 
  children, 
  mobile = {}, 
  tablet = {}, 
  desktop = {},
  className = ''
}) => {
  const { getResponsiveTextSize } = useResponsive();
  
  const textClasses = getResponsiveTextSize({
    mobile: mobile.className,
    tablet: tablet.className,
    desktop: desktop.className
  });

  return (
    <span className={`${textClasses} ${className}`}>
      {children}
    </span>
  );
};

// Responsive grid component
export const ResponsiveGrid = ({ 
  children, 
  mobile = {}, 
  tablet = {}, 
  desktop = {},
  className = ''
}) => {
  const { getResponsiveGridCols } = useResponsive();
  
  const gridClasses = getResponsiveGridCols({
    mobile: mobile.cols,
    tablet: tablet.cols,
    desktop: desktop.cols
  });

  const gapClasses = getResponsiveSpacing({
    mobile: mobile.gap,
    tablet: tablet.gap,
    desktop: desktop.gap
  });

  return (
    <div className={`grid ${gridClasses} ${gapClasses} ${className}`}>
      {children}
    </div>
  );
};

export default {
  breakpoints,
  deviceTypes,
  getDeviceType,
  isBreakpoint,
  getResponsiveClasses,
  getResponsiveSpacing,
  getResponsiveTextSize,
  getResponsiveGridCols,
  getResponsiveImageSize,
  getResponsivePadding,
  getResponsiveMargin,
  getResponsiveContainer,
  useResponsive,
  ResponsiveWrapper,
  ResponsiveImage,
  ResponsiveText,
  ResponsiveGrid
};
