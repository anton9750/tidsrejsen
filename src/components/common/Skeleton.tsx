import styled, { keyframes } from 'styled-components';

const shimmer = keyframes`
  0% { background-position: -200px 0; }
  100% { background-position: calc(200px + 100%) 0; }
`;

/** Placeholder block shown while content loads. */
export const Skeleton = styled.div<{ $height?: string }>`
  width: 100%;
  height: ${({ $height }) => $height ?? '120px'};
  border-radius: ${({ theme }) => theme.radii.lg};
  background:
    linear-gradient(
      90deg,
      transparent 0,
      ${({ theme }) => theme.colors.background} 50%,
      transparent 100%
    ),
    ${({ theme }) => theme.colors.surface};
  background-size:
    200px 100%,
    100% 100%;
  background-repeat: no-repeat;
  animation: ${shimmer} 1.4s linear infinite;

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`;
