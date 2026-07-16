type BrandMarkProps = {
  compact?: boolean
  inverse?: boolean
}

export function BrandMark({ compact = false, inverse = false }: BrandMarkProps) {
  return (
    <a className="brand-mark" href="#top" aria-label="CivicMapTrack home">
      <span className="brand-logo-wrap">
        <img src="/logo.png" alt="" width="44" height="44" />
      </span>
      {!compact && (
        <span className="brand-wordmark">
          <strong className={inverse ? 'text-white' : ''}>CivicMapTrack</strong>
          <small className={inverse ? 'text-slate-400' : ''}>Pakistan · Civic Services</small>
        </span>
      )}
    </a>
  )
}
