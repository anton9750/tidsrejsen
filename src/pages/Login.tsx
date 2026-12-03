import { useState } from 'react';
import styled from 'styled-components';
import { useAuth } from '../hooks/useAuth';
import { useT } from '../hooks/useT';

const LoginSection = styled.section`
  display: flex;
  justify-content: center;
  align-items: center;
  padding: ${({ theme }) => theme.spacing(10)} 0;
`;

const LoginCard = styled.div`
  width: 100%;
  max-width: 400px;
  padding: 40px;
  background: ${({ theme }) => theme.colors.surface};
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: ${({ theme }) => theme.radii.lg};
  text-align: center;
`;

const Description = styled.p`
  color: ${({ theme }) => theme.colors.textMuted};
  font-size: 14px;
  line-height: 1.6;
  margin-bottom: 28px;
`;

const Button = styled.button`
  width: 100%;
  padding: 13px;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 12px;
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: ${({ theme }) => theme.radii.md};
  background: ${({ theme }) => theme.colors.background};
  color: ${({ theme }) => theme.colors.text};
  font: inherit;
  font-weight: 600;
  cursor: pointer;

  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
  }
`;

const GoogleMark = styled.span`
  font-weight: bold;
  font-size: 18px;
  color: #4285f4;
`;

const ErrorText = styled.p`
  color: ${({ theme }) => theme.colors.accent};
  font-size: 0.9rem;
`;

export function Login() {
  const t = useT();
  const { user, loading, configured, signInWithGoogle, signOut } = useAuth();
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  async function handleSignIn() {
    setBusy(true);
    setError(null);
    const message = await signInWithGoogle();
    // On success the browser leaves the page, so we only get here on failure
    if (message) {
      setError(t('login_failed'));
      setBusy(false);
    }
  }

  async function handleSignOut() {
    setBusy(true);
    const message = await signOut();
    setBusy(false);
    if (message) setError(t('login_failed'));
  }

  return (
    <LoginSection>
      <LoginCard>
        <h1>{t('login_title')}</h1>

        {!configured && <Description>{t('login_not_configured')}</Description>}

        {configured && loading && <Description>{t('loading')}</Description>}

        {configured && !loading && user && (
          <>
            <Description>{t('login_signed_in_as', { email: user.email ?? user.id })}</Description>
            <Button type="button" onClick={handleSignOut} disabled={busy}>
              {t('login_sign_out')}
            </Button>
          </>
        )}

        {configured && !loading && !user && (
          <>
            <Description>{t('login_text')}</Description>
            <Button type="button" onClick={handleSignIn} disabled={busy}>
              <GoogleMark aria-hidden="true">G</GoogleMark>
              {t('login_google')}
            </Button>
          </>
        )}

        {error && <ErrorText role="alert">{error}</ErrorText>}
      </LoginCard>
    </LoginSection>
  );
}
