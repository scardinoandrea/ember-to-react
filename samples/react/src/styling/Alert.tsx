import styles from './alert.module.css';

interface Props {
  message: string;
  tone: 'info' | 'warning';
  compact: boolean;
}

export function Alert({ message, tone, compact }: Props) {
  const size = compact ? styles.compact : '';

  return (
    <div className={`${styles.alert} ${styles[tone]} ${size}`} role="status">
      {message}
    </div>
  );
}
