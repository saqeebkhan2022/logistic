const items=['FCPA compliance','HSE & QC standards','RFID-tracked inventory','24/7 CCTV monitoring','Middle East & Africa coverage','Part of FoodCo Holding'];
export default function TrustStrip(){return <div className="trust-strip"><div className="trust-inner">{[...items,...items].map((item,i)=><span key={i} aria-hidden={i>=items.length||undefined}><i/> {item}</span>)}</div></div>}
