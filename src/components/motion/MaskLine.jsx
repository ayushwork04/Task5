/** Clipping frame for a headline line; the line inside slides up and down. */
export default function MaskLine({ children }) {
  return (
    <span className="mask">
      <span className="mask-line">{children}</span>
    </span>
  )
}
