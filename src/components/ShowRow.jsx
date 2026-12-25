import ShowCard from './ShowCard'

function ShowRow({ id, title, shows }) {
  return (
    <section className="show-row" id={id}>
      <div className="show-row-header">
        <h2 className="show-row-title">{title}</h2>
        <span className="show-row-count">{shows.length} titles</span>
      </div>

      <div className="show-row-list">
        {shows.map((show) => (
          <ShowCard key={show.id} show={show} />
        ))}
      </div>
    </section>
  )
}

export default ShowRow
