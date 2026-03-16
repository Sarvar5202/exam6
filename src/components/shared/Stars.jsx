import StarIcon from '../../assets/icons/star.svg'

export default function Stars({ rating = 4, size = 14 }) {
  return (
    <div className="flex gap-0.5">
      {[1, 2, 3, 4, 5].map(i => (
        <img
          key={i}
          src={StarIcon}
          alt=""
          width={size}
          height={size}
          style={{ filter: i <= Math.round(rating) ? 'none' : 'grayscale(1) opacity(0.3)' }}
        />
      ))}
    </div>
  )
}
