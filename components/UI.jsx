import Icon from './Icon';
export function Brand(){return <a className="brand" href="/" aria-label="5PL Logistics Solutions home"><span className="brand-mark">5<span>PL</span></span><span className="brand-name">LOGISTICS<br/>SOLUTIONS</span></a>}
export function Button({href,children,secondary=false,arrow=true,className=''}){return <a href={href} className={'button '+(secondary?'button-outline ':'')+className}>{children}{arrow&&<Icon name="ArrowRight" size={18}/>}</a>}
export function Eyebrow({children}){return <p className="eyebrow"><span/>{children}</p>}
export function SectionHeading({label,title,description,center=false}){return <div className={'section-heading reveal '+(center?'center':'')}><div><Eyebrow>{label}</Eyebrow><h2>{title}</h2></div>{description&&<p className="section-description">{description}</p>}</div>}
export function Photo({name,alt,className='',...props}){return <img src={'/images/'+name+'.webp'} alt={alt} className={className} loading="lazy" decoding="async" {...props}/>}
