import { Link } from 'react-router-dom';
import { useT } from '../hooks/useT';

export function NotFound() {
  const t = useT();
  return (
    <section>
      <h1>{t('not_found_title')}</h1>
      <p>
        <Link to="/">{t('not_found_back')}</Link>
      </p>
    </section>
  );
}
