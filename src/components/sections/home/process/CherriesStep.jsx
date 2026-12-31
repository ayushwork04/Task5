import Floater from '../../../motion/Floater.jsx'
import MaskLine from '../../../motion/MaskLine.jsx'

export default function CherriesStep() {
  return (
    <article className="step theme-heatwave" data-motion="burst" data-page-id="home" data-section-id="home-churnhouse-cherries">
      <div className="step-scene">
        <img data-editable="home-churnhouse-cherries-backdrop" className="scene-backdrop" src="/images/bg-heatwave.webp" alt="" loading="lazy" width="1600" height="1000" />
        <Floater x={-4.6} y={1.4} size={8.6} depth={1.5} blur={2} turn={43}>
          <img data-editable="home-churnhouse-cherries-float-01" src="/images/cherry-pair.webp" alt="" loading="lazy" width="360" height="360" />
        </Floater>
        <Floater x={27.9} y={20.8} size={6.2} depth={0.8} blur={0} turn={-55}>
          <img data-editable="home-churnhouse-cherries-float-02" src="/images/cherry.webp" alt="" loading="lazy" width="350" height="350" />
        </Floater>
        <Floater x={38.9} y={18.7} size={4.6} depth={0.6} blur={0} turn={-37}>
          <img data-editable="home-churnhouse-cherries-float-03" src="/images/mint-leaf-a.webp" alt="" loading="lazy" width="282" height="282" />
        </Floater>
        <Floater x={42.4} y={17.8} size={5.4} depth={0.7} blur={0} turn={55}>
          <img data-editable="home-churnhouse-cherries-float-04" src="/images/cherry-pair.webp" alt="" loading="lazy" width="360" height="360" />
        </Floater>
        <Floater x={59.4} y={17.4} size={4.3} depth={0.6} blur={0} turn={-21}>
          <img data-editable="home-churnhouse-cherries-float-05" src="/images/cherry-pair.webp" alt="" loading="lazy" width="360" height="360" />
        </Floater>
        <Floater x={91.4} y={23.4} size={8.4} depth={1.5} blur={2} turn={16}>
          <img data-editable="home-churnhouse-cherries-float-06" src="/images/cherry.webp" alt="" loading="lazy" width="350" height="350" />
        </Floater>
        <Floater x={3.2} y={42.4} size={3.5} depth={0.6} blur={0} turn={-47}>
          <img data-editable="home-churnhouse-cherries-float-07" src="/images/cherry-pair.webp" alt="" loading="lazy" width="360" height="360" />
        </Floater>
        <Floater x={9.6} y={46.3} size={7.2} depth={1} blur={0} turn={-32}>
          <img data-editable="home-churnhouse-cherries-float-08" src="/images/cherry-pair.webp" alt="" loading="lazy" width="360" height="360" />
        </Floater>
        <Floater x={16.8} y={47.8} size={4.2} depth={0.7} blur={0} turn={60}>
          <img data-editable="home-churnhouse-cherries-float-09" src="/images/mint-leaf-b.webp" alt="" loading="lazy" width="252" height="252" />
        </Floater>
        <Floater x={62.1} y={58.0} size={6.1} depth={0.9} blur={0} turn={46}>
          <img data-editable="home-churnhouse-cherries-float-10" src="/images/cherry-pair.webp" alt="" loading="lazy" width="360" height="360" />
        </Floater>
        <Floater x={75.1} y={62.6} size={3.6} depth={0.6} blur={0} turn={22}>
          <img data-editable="home-churnhouse-cherries-float-11" src="/images/cherry.webp" alt="" loading="lazy" width="350" height="350" />
        </Floater>
        <Floater x={84.5} y={59.0} size={6.9} depth={1} blur={0} turn={-14}>
          <img data-editable="home-churnhouse-cherries-float-12" src="/images/cherry-pair.webp" alt="" loading="lazy" width="360" height="360" />
        </Floater>
        <Floater x={52.6} y={69.6} size={5.4} depth={0.8} blur={0} turn={-56}>
          <img data-editable="home-churnhouse-cherries-float-13" src="/images/cherry-pair.webp" alt="" loading="lazy" width="360" height="360" />
        </Floater>
        <Floater x={85.5} y={79.1} size={5.5} depth={1.1} blur={1} turn={49}>
          <img data-editable="home-churnhouse-cherries-float-14" src="/images/cherry.webp" alt="" loading="lazy" width="350" height="350" />
        </Floater>
      </div>
      <div className="step-copy">
        <p data-editable="home-churnhouse-cherries-kicker" className="kicker">Step 01 / 08 · The taproom</p>
        <h3 className="step-title display">
          <MaskLine><span data-editable="home-churnhouse-cherries-title-1">Cherries,</span></MaskLine>
          <MaskLine><span data-editable="home-churnhouse-cherries-title-2">pitted by hand.</span></MaskLine>
        </h3>
        <p data-editable="home-churnhouse-cherries-text" className="step-text">Dark cherries from one orchard, pitted the slow way, so every bottle has real fruit in it.</p>
      </div>
    </article>
  )
}
