// 1. Ensure the file extension is .tsx
// 2. Define the type clearly

interface LogoProps {
  className?: string;
}

export const LogoSVG = ({ className = "w-12 h-12" }: LogoProps) => (
  <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
    {/* Crown */}
    <path d="M25 25L37.5 35L50 15L62.5 35L75 25V40H25V25Z" fill="currentColor" />
    {/* Circular C */}
    <path d="M70 55C70 41.1929 58.8071 30 45 30C31.1929 30 20 41.1929 20 55C20 68.8071 31.1929 80 45 80C58.8071 80 70 68.8071 70 55Z" stroke="currentColor" strokeWidth="6" fill="transparent" />
    {/* Bean Shape */}
    <path d="M45 40C40 40 38 48 38 55C38 62 40 70 45 70C50 70 52 62 52 55C52 48 50 40 45 40ZM45 40C43 45 43 65 45 70" stroke="currentColor" strokeWidth="2.5" />
  </svg>
);