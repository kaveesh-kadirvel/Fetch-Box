export default function TreatIllustration({ shape }: { shape: "strips" | "cubes" }) {
  if (shape === "strips") {
    return (
      <svg viewBox="0 0 280 230" role="img" aria-label="Illustration of chicken strips">
        <path
          d="M52 157c-5-13 2-23 13-27l112-42c12-4 23 2 28 15l4 10-144 53-13-9Z"
          fill="#d9874f"
          stroke="#40271D"
          strokeWidth="6"
          strokeLinejoin="round"
        />
        <path
          d="M70 181c-5-12 1-23 13-27l107-39c12-4 23 2 28 15l4 10-138 50-14-9Z"
          fill="#F39A54"
          stroke="#40271D"
          strokeWidth="6"
          strokeLinejoin="round"
        />
        <path
          d="M94 202c-5-12 1-23 13-27l96-35c12-5 23 1 27 14l4 10-125 46-15-8Z"
          fill="#f3b26e"
          stroke="#40271D"
          strokeWidth="6"
          strokeLinejoin="round"
        />
        <path
          d="m79 139 8 4m25-18 8 3m39-23 8 4m-76 82 9 2m40-17 8 4m38-17 8 3"
          fill="none"
          stroke="#FFF8E9"
          strokeWidth="5"
          strokeLinecap="round"
        />
        <path
          d="m44 75 13 14m163-33-14 12m32 103 18 2"
          fill="none"
          stroke="#40271D"
          strokeWidth="6"
          strokeLinecap="round"
        />
        <circle cx="68" cy="53" r="13" fill="#F47F70" />
        <path d="M216 48v25m-12-12h25" stroke="#F47F70" strokeWidth="6" strokeLinecap="round" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 280 230" role="img" aria-label="Illustration of chicken cubes">
      <path
        d="m59 127 48-45 54 12 4 54-50 37-54-10-2-48Z"
        fill="#d9874f"
        stroke="#40271D"
        strokeWidth="6"
        strokeLinejoin="round"
      />
      <path
        d="m107 82 49-41 56 13-5 52-46 42-50-19-4-47Z"
        fill="#F39A54"
        stroke="#40271D"
        strokeWidth="6"
        strokeLinejoin="round"
      />
      <path
        d="m161 94 52-42 44 31-4 56-46 40-46-31V94Z"
        fill="#f3b26e"
        stroke="#40271D"
        strokeWidth="6"
        strokeLinejoin="round"
      />
      <path
        d="m79 132 28 5m15-39 4 32m40-66 31 8m-14 38 3 31m32 22 24-20"
        fill="none"
        stroke="#FFF8E9"
        strokeWidth="5"
        strokeLinecap="round"
      />
      <path
        d="m48 68 13 13m190-9 13-13m-11 128 16 3"
        fill="none"
        stroke="#40271D"
        strokeWidth="6"
        strokeLinecap="round"
      />
      <circle cx="79" cy="48" r="12" fill="#F47F70" />
      <path d="M216 32v24m-12-12h25" stroke="#F47F70" strokeWidth="6" strokeLinecap="round" />
    </svg>
  );
}
