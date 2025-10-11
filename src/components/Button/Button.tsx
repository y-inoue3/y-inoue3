import './button.css';

export interface ButtonProps {
  /** Is this the principal call to action on the page? */
  primary?: boolean;
  /** Button variant */
  variant?: 'primary' | 'secondary' | 'danger';
  /** What background color to use */
  backgroundColor?: string;
  /** How large should the button be? */
  size?: 'small' | 'medium' | 'large';
  /** Button contents */
  label: string;
  /** Optional click handler */
  onClick?: () => void;
  /** Is button disabled? */
  disabled?: boolean;
}

/** Primary UI component for user interaction */
export const Button = ({
  primary = false,
  variant,
  size = 'medium',
  backgroundColor,
  label,
  disabled = false,
  onClick,
  ...props
}: ButtonProps) => {
  // variantが指定されている場合はそれを使用、そうでなければprimaryプロパティを使用
  const buttonVariant = variant || (primary ? 'primary' : 'secondary');

  const mode =
    buttonVariant === 'primary'
      ? 'storybook-button--primary'
      : buttonVariant === 'danger'
        ? 'storybook-button--danger'
        : 'storybook-button--secondary';

  return (
    <button
      type="button"
      className={['storybook-button', `storybook-button--${size}`, mode].join(
        ' '
      )}
      disabled={disabled}
      onClick={onClick}
      {...props}
    >
      {label}
      <style jsx>{`
        button {
          background-color: ${backgroundColor};
        }
      `}</style>
    </button>
  );
};
