import { useState } from 'react';
import styled from 'styled-components';
import { Link } from 'react-router-dom';
import { readString, writeString } from '../../lib/storage';
import { useT } from '../../hooks/useT';

const CONSENT_KEY = 'tidsrejsen-cookie-consent';

const Banner = styled.aside`
  position: fixed;
  left: 0;
  right: 0;
  bottom: 0;
  z-index: 20;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: ${({ theme }) => theme.spacing(4)};
  padding: ${({ theme }) => theme.spacing(4)} ${({ theme }) => theme.spacing(6)};
  background: ${({ theme }) => theme.colors.surface};
  border-top: 1px solid ${({ theme }) => theme.colors.border};
  box-shadow: 0 -4px 16px rgba(0, 0, 0, 0.12);
  font-size: 0.9rem;
`;

const Text = styled.p`
  margin: 0;
  flex: 1 1 320px;
  color: ${({ theme }) => theme.colors.text};
  line-height: 1.5;
`;

const Actions = styled.div`
  display: flex;
  align-items: center;
  gap: ${({ theme }) => theme.spacing(3)};
  flex-wrap: wrap;
`;

const AcceptButton = styled.button`
  padding: ${({ theme }) => theme.spacing(2)} ${({ theme }) => theme.spacing(5)};
  border: none;
  border-radius: ${({ theme }) => theme.radii.sm};
  background: ${({ theme }) => theme.colors.primary};
  color: ${({ theme }) => theme.colors.primaryText};
  font: inherit;
  font-weight: 600;
  cursor: pointer;
`;

/** Only strictly necessary storage is used, so the banner is informational and records that it was seen. */
export function CookieBanner() {
  const t = useT();
  const [visible, setVisible] = useState(() => readString(CONSENT_KEY) === null);

  if (!visible) {
    return null;
  }

  return (
    <Banner role="region" aria-label={t('cookie_text')}>
      <Text>{t('cookie_text')}</Text>
      <Actions>
        <Link to="/privatliv">{t('cookie_privacy_link')}</Link>
        <AcceptButton
          type="button"
          onClick={() => {
            writeString(CONSENT_KEY, 'seen');
            setVisible(false);
          }}
        >
          {t('cookie_accept')}
        </AcceptButton>
      </Actions>
    </Banner>
  );
}
