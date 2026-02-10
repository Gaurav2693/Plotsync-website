import { ReactNode } from 'react';

// Typography Components
interface HeadingProps {
  level: 1 | 2 | 3;
  children: ReactNode;
  className?: string;
  color?: 'white' | 'dark';
}

export function Heading({ level, children, className = '', color = 'dark' }: HeadingProps) {
  const baseClasses = "font-['Montserrat',sans-serif] font-medium";
  const colorClass = color === 'white' ? 'text-white' : 'text-[#0B1F2A]';
  
  const styles = {
    1: 'text-[48px] leading-[48px]',
    2: 'text-[40px] leading-[48px]',
    3: 'text-[20px] leading-[28px]'
  };

  const Tag = `h${level}` as keyof JSX.IntrinsicElements;

  return (
    <Tag className={`${baseClasses} ${styles[level]} ${colorClass} ${className}`}>
      {children}
    </Tag>
  );
}

// Paragraph Component
interface ParagraphProps {
  children: ReactNode;
  className?: string;
  size?: 'small' | 'medium' | 'large';
  color?: 'gray' | 'white';
}

export function Paragraph({ children, className = '', size = 'medium', color = 'gray' }: ParagraphProps) {
  const baseClasses = "font-['Inter',sans-serif] font-normal";
  const colorClass = color === 'gray' ? 'text-[#6B7C85]' : 'text-white/70';
  
  const sizeClasses = {
    small: 'text-[14px] leading-[20px]',
    medium: 'text-[16px] leading-[26px]',
    large: 'text-[18px] leading-[29.25px]'
  };

  return (
    <p className={`${baseClasses} ${sizeClasses[size]} ${colorClass} ${className}`}>
      {children}
    </p>
  );
}

// Badge Component
interface BadgeProps {
  children: ReactNode;
  variant: 'planned' | 'development' | 'coming' | 'roadmap';
}

export function Badge({ children, variant }: BadgeProps) {
  const styles = {
    planned: 'bg-[#3EE6B0] text-[#123530]',
    development: 'bg-[rgba(62,230,176,0.08)] text-[#3EE6B0]',
    coming: 'bg-[rgba(0,180,216,0.08)] text-[#00B4D8]',
    roadmap: 'bg-gradient-to-r from-[rgba(0,180,216,0.1)] to-[rgba(62,230,176,0.1)] border border-[rgba(0,180,216,0.2)] text-white'
  };

  return (
    <div className={`inline-flex items-center px-3 py-1 rounded-full ${styles[variant]}`}>
      <span className="font-['Inter',sans-serif] font-medium text-[12px] leading-[16px] tracking-[0.35px] uppercase">
        {children}
      </span>
    </div>
  );
}

// Icon Container Component
interface IconContainerProps {
  children: ReactNode;
  color: 'cyan' | 'mint' | 'amber' | 'dark' | 'gray';
  size?: 'small' | 'medium';
}

export function IconContainer({ children, color, size = 'medium' }: IconContainerProps) {
  const colorStyles = {
    cyan: 'border-[#00B4D8]',
    mint: 'border-[#3EE6B0]',
    amber: 'border-[#FFB703]',
    dark: 'border-[#3EE6B0]',
    gray: 'border-[#6B7C85]'
  };

  const sizeStyles = {
    small: 'w-12 h-12',
    medium: 'w-12 h-12'
  };

  return (
    <div className={`bg-white ${sizeStyles[size]} rounded-full border-2 ${colorStyles[color]} shadow-[0px_4px_6px_0px_rgba(0,0,0,0.1),0px_2px_4px_0px_rgba(0,0,0,0.1)] flex items-center justify-center`}>
      {children}
    </div>
  );
}

// Timeline Dot Component
interface TimelineDotProps {
  color: 'cyan' | 'mint' | 'amber' | 'white';
  quarter: string;
}

export function TimelineDot({ color, quarter }: TimelineDotProps) {
  const colorStyles = {
    cyan: 'bg-[#00B4D8]',
    mint: 'bg-[#3EE6B0]',
    amber: 'bg-[#FFB703]',
    white: 'bg-white'
  };

  return (
    <div className="flex items-center gap-2">
      <div className={`w-1.5 h-1.5 rounded-full ${colorStyles[color]}`} />
      <Paragraph size="small">{quarter}</Paragraph>
    </div>
  );
}

// Timeline Connector Component
interface TimelineConnectorProps {
  color: 'cyan' | 'mint' | 'amber' | 'dark' | 'gray';
}

export function TimelineConnector({ color }: TimelineConnectorProps) {
  const colorStyles = {
    cyan: 'bg-[rgba(0,180,216,0.19)]',
    mint: 'bg-[rgba(62,230,176,0.19)]',
    amber: 'bg-[rgba(255,183,3,0.19)]',
    dark: 'bg-[rgba(11,31,42,0.19)]',
    gray: 'bg-[rgba(107,124,133,0.19)]'
  };

  return (
    <div className={`w-0.5 flex-1 ${colorStyles[color]}`} />
  );
}

// Feature Card Component
interface FeatureCardProps {
  icon: ReactNode;
  iconColor: 'cyan' | 'mint' | 'amber' | 'dark' | 'gray';
  title: string;
  badge: ReactNode;
  description: string;
  timeline: string;
  timelineColor: 'cyan' | 'mint' | 'amber' | 'white';
  connectorColor: 'cyan' | 'mint' | 'amber' | 'dark' | 'gray';
}

export function FeatureCard({ 
  icon, 
  iconColor, 
  title, 
  badge, 
  description, 
  timeline, 
  timelineColor,
  connectorColor 
}: FeatureCardProps) {
  return (
    <div className="flex gap-6 items-start">
      {/* Icon & Timeline */}
      <div className="flex flex-col items-center gap-4 w-12 shrink-0">
        <IconContainer color={iconColor} size="medium">
          {icon}
        </IconContainer>
        <TimelineConnector color={connectorColor} />
      </div>

      {/* Content */}
      <div className="flex-1 flex flex-col gap-2 pt-1">
        {/* Title & Badge */}
        <div className="flex items-center gap-3">
          <Heading level={3} color="white">{title}</Heading>
          {badge}
        </div>

        {/* Description */}
        <Paragraph size="medium" color="gray" className="whitespace-pre-wrap">
          {description}
        </Paragraph>

        {/* Timeline */}
        <TimelineDot color={timelineColor} quarter={timeline} />
      </div>
    </div>
  );
}

// Button Component
interface ButtonProps {
  children: ReactNode;
  variant: 'primary' | 'secondary';
  size?: 'medium' | 'large';
  onClick?: () => void;
}

export function Button({ children, variant, size = 'medium', onClick }: ButtonProps) {
  const baseClasses = "font-['Montserrat',sans-serif] font-semibold rounded-lg transition-all duration-300 inline-flex items-center justify-center";
  
  const variantStyles = {
    primary: 'bg-[#123530] text-white hover:bg-[#0F2A26]',
    secondary: 'bg-transparent border-2 border-white text-white hover:bg-white/10'
  };

  const sizeStyles = {
    medium: 'px-6 py-3 text-[14px]',
    large: 'px-8 py-4 text-[16px]'
  };

  return (
    <button 
      className={`${baseClasses} ${variantStyles[variant]} ${sizeStyles[size]}`}
      onClick={onClick}
    >
      {children}
    </button>
  );
}

// Section Container Component
interface SectionContainerProps {
  children: ReactNode;
  background?: 'dark' | 'light' | 'white';
  className?: string;
}

export function SectionContainer({ children, background = 'dark', className = '' }: SectionContainerProps) {
  const bgStyles = {
    dark: 'bg-[#0B1F2A]',
    light: 'bg-[#F4F7F8]',
    white: 'bg-white'
  };

  return (
    <section className={`py-20 px-6 ${bgStyles[background]} ${className}`}>
      <div className="max-w-[1024px] mx-auto">
        {children}
      </div>
    </section>
  );
}
