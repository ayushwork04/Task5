/**
 * The live cone. Every scoop and topping stays mounted with its own image, so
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
      <img data-editable="home-mix-cone-waffle" className="mix-waffle" src="/images/waffle-cone.webp" alt="Waffle cone" loading="lazy" width="480" height="809" />
      <div {...slot('heatwave')}><img data-editable="home-mix-cone-heatwave" src="/images/scoop-heatwave.webp" alt="Raspberry scoop" loading="lazy" width="432" height="379" /></div>
      <div {...slot('golden-hour')}><img data-editable="home-mix-cone-golden-hour" src="/images/scoop-golden-hour.webp" alt="Brown butter scoop" loading="lazy" width="448" height="376" /></div>
      <div {...slot('monsoon')}><img data-editable="home-mix-cone-monsoon" src="/images/scoop-monsoon.webp" alt="Pistachio scoop" loading="lazy" width="436" height="374" /></div>
      <div {...slot('sunbreak')}><img data-editable="home-mix-cone-sunbreak" src="/images/scoop-sunbreak.webp" alt="Mandarin scoop" loading="lazy" width="468" height="376" /></div>
      <div {...slot('thunderstorm')}><img data-editable="home-mix-cone-thunderstorm" src="/images/scoop-thunderstorm.webp" alt="Blueberry scoop" loading="lazy" width="434" height="368" /></div>
      <div {...slot('whiteout')}><img data-editable="home-mix-cone-whiteout" src="/images/scoop-whiteout.webp" alt="Vanilla scoop" loading="lazy" width="442" height="382" /></div>
      <div {...crown('cherries')}><img data-editable="home-mix-cone-cherries" src="/images/topping-raspberries.webp" alt="Raspberries" loading="lazy" width="531" height="287" /></div>
      <div {...crown('honeycomb')}><img data-editable="home-mix-cone-honeycomb" src="/images/topping-brittle.webp" alt="Hazelnut brittle" loading="lazy" width="524" height="300" /></div>
      <div {...crown('blackberries')}><img data-editable="home-mix-cone-blackberries" src="/images/topping-blueberries.webp" alt="Blueberries" loading="lazy" width="501" height="254" /></div>
      <div {...crown('coconut')}><img data-editable="home-mix-cone-coconut" src="/images/topping-mallows.webp" alt="Toasted marshmallows" loading="lazy" width="508" height="264" /></div>
    </div>
  )
}
