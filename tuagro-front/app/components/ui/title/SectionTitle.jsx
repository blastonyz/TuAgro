import './section.title.css';

// `size` se mantiene por compatibilidad pero ya no pisa el tamaño: lo define section.title.css
const SectionTitle = ({ text, className = '' }) => {
  return (
    <div className="titleContainer">
      <h2 className={`sectionTitle ${className}`.trim()}>{text}</h2>
    </div>
  )
}

export default SectionTitle
