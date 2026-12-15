export default function AuroraBackdrop() {
  return <svg className="gallery-sky" viewBox="0 0 1200 380" preserveAspectRatio="none" aria-hidden="true">
    <defs>
      <linearGradient id="ribbon" x2="1" y2=".2" gradientUnits="objectBoundingBox"><stop stopColor="#b4dbff"/><stop offset=".25" stopColor="#e1c6ff"/><stop offset=".56" stopColor="#f2edff"/><stop offset=".78" stopColor="#b9cfff"/><stop offset="1" stopColor="#ead3ff"/></linearGradient>
      <filter id="mist" x="-20%" y="-60%" width="140%" height="220%"><feGaussianBlur stdDeviation="17"/></filter>
    </defs>
    <path d="M-70 299 Q75 121 274 229 T640 310 Q943 325 1050 75 T1280 -31" fill="none" stroke="url(#ribbon)" strokeWidth="86" filter="url(#mist)"/>
    <path d="M-30 248 Q96 150 282 233 T640 304 Q894 302 1055 127 T1250 10" fill="none" stroke="white" strokeOpacity=".65" strokeWidth="3"/>
  </svg>
}
