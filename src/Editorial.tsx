import { motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import './editorial.css'
import SpotlightCard from './reactbits/SpotlightCard'

const categories = [
  { name: 'CAMISETAS', image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=800&q=85' },
  { name: 'BERMUDAS', image: 'https://images.unsplash.com/photo-1591195853828-11db59a44f6b?auto=format&fit=crop&w=800&q=85' },
  { name: 'BONÉS', image: 'https://images.unsplash.com/photo-1588850561407-ed78c282e89b?auto=format&fit=crop&w=800&q=85' },
  { name: 'TÊNIS', image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=800&q=85' },
]

export default function Editorial({ onBrand }: { onBrand: (brand: string) => void }) {
  return <section className="editorial" aria-label="Categorias e marcas"><div className="editorial-wrap"><div className="editorial-heading"><div><p>ESCOLHA SEU ESTILO</p><h2>Vista o seu próximo capítulo<span>.</span></h2></div><p>O básico certo, o tênis marcante e os detalhes que completam o look.</p></div><div className="editorial-categories">{categories.map((item, index) => <motion.a href="#produtos" className="editorial-category" key={item.name} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * .08 }}><img src={item.image} alt="" loading="lazy"/><span className="editorial-gradient"/><small>0{index + 1} / DOMANI</small><strong>{item.name}<ArrowUpRight size={24}/></strong></motion.a>)}</div><div className="editorial-brands"><span>MARCAS DA SELEÇÃO</span><div>Tommy Hilfiger <b>·</b> Ralph Lauren <b>·</b> Lacoste <b>·</b> Champion <b>·</b> Golden Goose <b>·</b> Veja <b>·</b> Nike Air Force <b>·</b> Nike Dunk</div></div><div className="brand-spotlights">{['Tommy Hilfiger','Ralph Lauren','Lacoste','Champion','Golden Goose','Veja','Nike Air Force','Nike Dunk'].map(brand => <SpotlightCard key={brand} className="brand-spotlight" theme="dark" spotlightColor="#d8b47b" intensity={.85} borderGlow={.7}><span>SELEÇÃO DOMANI</span><strong>{brand}</strong><a href="#produtos" onClick={() => onBrand(brand)}>Ver produtos <ArrowUpRight size={16}/></a></SpotlightCard>)}</div></div></section>
}
