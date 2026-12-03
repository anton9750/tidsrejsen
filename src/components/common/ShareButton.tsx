import { useState } from 'react';
import styled from 'styled-components';
import { useT } from '../../hooks/useT';

const Button = styled.button`
  padding: ${({ theme }) => theme.spacing(2)} ${({ theme }) => theme.spacing(4)};
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: ${({ theme }) => theme.radii.sm};
  background: ${({ theme }) => theme.colors.surface};
  color: ${({ theme }) => theme.colors.text};
  font: inherit;
  cursor: pointer;
`;

const Message = styled.span`
  font-size: 0.85rem;
  color: ${({ theme }) => theme.colors.textMuted};
  margin-left: ${({ theme }) => theme.spacing(2)};
`;

/** Copies the current address. For filtered views, the filters live in the URL, so the copied link keeps them. */
export function ShareButton() {
  const t = useT();
  const [message, setMessage] = useState<string | null>(null);

  async function copyLink() {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setMessage(t('share_copied'));
    } catch {
      setMessage(t('share_failed'));
    }
  }

  return (
    <>
      <Button type="button" onClick={copyLink}>
        {t('share_copy')}
      </Button>
      {message && <Message role="status">{message}</Message>}
    </>
  );
}
