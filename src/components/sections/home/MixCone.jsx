/**
 * The live glass. Every soda layer and topping stays mounted with its own image, so
 * replacing one is permanent; choosing it only drops it into place.
 */
export default function MixCone({ scoops, topping }) {
  const slot = (id) => {
    const index = scoops.indexOf(id)
    return { className: `mix-scoop ${index >= 0 ? 'is-on' : ''}`, style: { '--slot': Math.max(0, index) } }
  }
  const crown = (id) => ({
    className: `mix-topping ${topping === id && scoops.length ? 'is-on' : ''}`,
    style: { '--slot': scoops.length },
  })

  return (
    <div className="mix-cone" data-page-id="home" data-section-id="home-mix-cone">
      <img data-editable="home-mix-cone-waffle" className="mix-waffle" src="/images/glass-base.webp" alt="Tall glass of ice and sparkling water" loading="lazy" width="480" height="809" />
      <div {...slot('heatwave')}><img data-editable="home-mix-cone-heatwave" src="/images/glass-heatwave.webp" alt="Blood Fizz soda" loading="lazy" width="480" height="420" /></div>
      <div {...slot('golden-hour')}><img data-editable="home-mix-cone-golden-hour" src="/images/glass-golden-hour.webp" alt="Dark Cola soda" loading="lazy" width="480" height="420" /></div>
      <div {...slot('monsoon')}><img data-editable="home-mix-cone-monsoon" src="/images/glass-monsoon.webp" alt="Yuzu Mint soda" loading="lazy" width="480" height="420" /></div>
      <div {...slot('sunbreak')}><img data-editable="home-mix-cone-sunbreak" src="/images/glass-sunbreak.webp" alt="Ginger Pine soda" loading="lazy" width="480" height="420" /></div>
      <div {...slot('thunderstorm')}><img data-editable="home-mix-cone-thunderstorm" src="/images/glass-thunderstorm.webp" alt="Hibiscus Berry soda" loading="lazy" width="480" height="420" /></div>
      <div {...slot('whiteout')}><img data-editable="home-mix-cone-whiteout" src="/images/glass-whiteout.webp" alt="Glacier Lychee soda" loading="lazy" width="480" height="420" /></div>
      <div {...crown('cherries')}><img data-editable="home-mix-cone-cherries" src="/images/topping-cherries.webp" alt="Cherries" loading="lazy" width="503" height="260" /></div>
      <div {...crown('honeycomb')}><img data-editable="home-mix-cone-honeycomb" src="/images/topping-honeycomb.webp" alt="Honeycomb" loading="lazy" width="539" height="318" /></div>
      <div {...crown('blackberries')}><img data-editable="home-mix-cone-blackberries" src="/images/topping-blackberries.webp" alt="Blackberries" loading="lazy" width="519" height="281" /></div>
      <div {...crown('coconut')}><img data-editable="home-mix-cone-coconut" src="/images/topping-coconut.webp" alt="Coconut halves" loading="lazy" width="491" height="278" /></div>
    </div>
  )
}
