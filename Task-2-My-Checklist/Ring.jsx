export default function Ring({p,c,children}){return <div className="ring" style={{background:`conic-gradient(${c} ${p*3.6}deg,#0001 0)`}}><i>{children}</i></div>}
