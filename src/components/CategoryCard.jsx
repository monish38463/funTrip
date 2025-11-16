import './CategoryCard.css'

function CategoryCard({ category, icon, isActive, onClick }) {
  return (
    <div 
      className={`category-card ${isActive ? 'active' : ''}`}
      onClick={onClick}
    >
      <div className="category-icon">
        <img src={icon} alt={category} />
      </div>
      <div className="category-name">{category}</div>
    </div>
  )
}

export default CategoryCard

