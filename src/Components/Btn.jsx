// import "./css/Btn.css"
const Btn = (props) => {
    const {text,className,style,icon, onClick} = props
  return (
    <button onClick={onClick} style={style} className={className}>{text}{icon}</button>
  )
}

export default Btn
