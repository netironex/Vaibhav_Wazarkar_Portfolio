import { motion } from 'framer-motion';

export const Button = ({
  children,
  variant = 'primary',
  size = 'md',
  className = '',
  onClick,
  ...props
}) => {
  const variantStyles = {
    primary: 'bg-accent-green text-bg-primary hover:bg-accent-blue',
    secondary: 'bg-transparent border border-accent-green text-accent-green hover:bg-accent-green hover:text-bg-primary',
    ghost: 'bg-transparent text-text-primary hover:text-accent-green',
  };

  const sizeStyles = {
    sm: 'px-3 py-1.5 text-sm',
    md: 'px-6 py-2.5 text-base',
    lg: 'px-8 py-3 text-lg',
  };

  return (
    <motion.button
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      className={`
        font-mono font-semibold rounded-lg transition-all duration-300
        ${variantStyles[variant]}
        ${sizeStyles[size]}
        ${className}
      `}
      onClick={onClick}
      {...props}
    >
      {children}
    </motion.button>
  );
};

export const Card = ({ children, className = '', ...props }) => (
  <motion.div
    whileHover={{ y: -5 }}
    className={`
      console-surface rounded-xl p-6
      glow-border transition-all duration-300
      ${className}
    `}
    {...props}
  >
    {children}
  </motion.div>
);

export const Badge = ({ children, variant = 'default', className = '' }) => {
  const variantStyles = {
    default: 'bg-accent-green text-bg-primary',
    secondary: 'bg-accent-blue text-white',
    outline: 'border border-accent-green text-accent-green bg-transparent',
  };

  return (
    <span
      className={`
        inline-block px-3 py-1 rounded-full text-sm font-mono font-semibold
        ${variantStyles[variant]}
        ${className}
      `}
    >
      {children}
    </span>
  );
};

export const SectionHeader = ({ title, subtitle, className = '' }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    className={`mb-12 ${className}`}
  >
    <h2 className="text-4xl md:text-5xl font-bold font-mono text-accent-green mb-3 tracking-tight">
      {'> '}{title}
    </h2>
    {subtitle && (
      <p className="text-text-secondary text-lg">{subtitle}</p>
    )}
  </motion.div>
);
