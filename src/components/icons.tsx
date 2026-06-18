import type { SVGProps } from "react";

/**
 * Ethos wordmark, extracted from ethos.com. Uses `currentColor` so the navbar
 * can flip it from white (over hero) to cypress green (scrolled) via text color.
 */
export function EthosLogo(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 66 12" fill="currentColor" xmlns="http://www.w3.org/2000/svg" {...props}>
      <title>Ethos</title>
      <path d="M12.425 0.172768V2.0675H16.3575V11.5423H18.3233V2.0675H22.2553V0.172768H12.425ZM0 0.172768V11.5423H8.7054V9.64721H1.96581V6.80491H7.82165V4.91018H1.96581V2.0675H8.7054V0.172768H0ZM34.0515 0.172768V4.91018H28.1537V0.172768H26.1875V11.5423H28.1537V6.80491H34.0515V11.5423H36.0174V0.172768H34.0515ZM51.0619 1.24484C50.6631 0.860434 50.1896 0.555505 49.6686 0.347465C49.1475 0.139425 48.589 0.0323486 48.025 0.0323486C47.4609 0.0323486 46.9024 0.139425 46.3814 0.347465C45.8603 0.555505 45.3868 0.860434 44.988 1.24484C44.7456 1.47881 44.2408 2.02578 44.0683 2.29518C44.8884 1.80727 45.8551 1.59977 46.8126 1.70611C47.77 1.81245 48.6624 2.22645 49.3459 2.88136C50.0294 3.53627 50.4641 4.39394 50.5801 5.31612C50.6961 6.2383 50.4865 7.17124 49.9851 7.96458L50.0514 7.90073C50.3389 7.73255 50.8135 7.33858 51.0619 7.09916C51.4608 6.71476 51.7771 6.25842 51.993 5.75617C52.2088 5.25393 52.3199 4.71563 52.3199 4.172C52.3199 3.62837 52.2088 3.09007 51.993 2.58783C51.7771 2.08559 51.4608 1.62924 51.0619 1.24484Z" />
      <path d="M43.7813 8.26131C42.0937 6.6348 41.0601 3.64302 42.9646 0.480333L42.0743 1.33835C40.8956 2.47456 40.2334 4.01557 40.2334 5.62237C40.2334 7.22917 40.8957 8.77015 42.0745 9.9063C43.2534 11.0425 44.8522 11.6807 46.5193 11.6807C48.1864 11.6806 49.7852 11.0423 50.9639 9.90611L51.8541 9.04808C48.7291 10.7992 45.6194 10.033 43.7813 8.26131ZM60.7327 11.7115C63.5884 11.7115 65.4334 10.3478 65.4334 8.23697C65.4334 6.25802 63.9902 5.54223 61.6613 5.02991L60.2347 4.7282C58.9503 4.45452 58.254 4.13646 58.254 3.23951C58.254 2.32504 59.1381 1.73421 60.5066 1.73421C61.7833 1.73421 62.907 2.19125 63.5993 2.99049L65.0808 1.84269C64.2653 0.992719 62.8266 0 60.5587 0C57.9963 0 56.1363 1.4046 56.1363 3.34021C56.1363 5.54911 58.0124 6.22338 59.647 6.56402L61.2304 6.89959C62.4821 7.16159 63.3157 7.52092 63.3157 8.42137C63.3157 9.38918 62.4122 9.94354 60.8374 9.94354C59.1195 9.94354 57.821 9.13029 57.2769 8.31042L55.6512 9.43862C56.4885 10.5446 58.2524 11.7114 60.7327 11.7114" />
    </svg>
  );
}

export function ChevronDownIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth={1.4} strokeLinecap="round" strokeLinejoin="round" xmlns="http://www.w3.org/2000/svg" {...props}>
      <path d="M4 6l4 4 4-4" />
    </svg>
  );
}

export function SearchIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" xmlns="http://www.w3.org/2000/svg" {...props}>
      <circle cx="9" cy="9" r="6" />
      <path d="M17 17l-3.5-3.5" />
    </svg>
  );
}

export function AccountIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" xmlns="http://www.w3.org/2000/svg" {...props}>
      <circle cx="10" cy="10" r="8.25" />
      <circle cx="10" cy="8" r="2.75" />
      <path d="M4.7 16.2c.9-2.2 2.9-3.4 5.3-3.4s4.4 1.2 5.3 3.4" />
    </svg>
  );
}

/** FAQ toggle icon — a plus that callers rotate 45° to an × when open. */
export function PlusIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg" {...props}>
      <rect x="4" y="11" width="16" height="2" rx="1" />
      <rect x="11" y="4" width="2" height="16" rx="1" />
    </svg>
  );
}
