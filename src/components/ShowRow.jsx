import ShowCard from './ShowCard'

function ShowRow({ id, title, shows, emptyMessage }) {
  return (
    <section className="show-row" id={id}>
      <div className="show-row-header">
        <h2 className="show-row-title">{title}</h2>
        <span className="show-row-count">{shows.length} titles</span>
      </div>

      {shows.length === 0 && emptyMessage ? (
        <div className="empty-row-message">{emptyMessage}</div>
      ) : (
        <div className="show-row-list">
          {shows.map((show) => (
            <ShowCard key={show.id} show={show} />
          ))}
        </div>
      )}
    </section>
  )
}

export default ShowRow
