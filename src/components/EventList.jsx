
import EventCard from "./EventCard";

function EventList({ events, now, onEdit, onDelete }) {

  // Display message if no events exist
  if (events.length === 0) {
    return (
      <div className="empty-message">
        <div className="empty-icon">📅</div>

        <h3>No Events Added Yet!</h3>

        <p>
          Start planning your special moments
          by adding your first event.
        </p>
      </div>
    );
  }

  return (
    <div className="event-list">

      {events.map((event) => (
        <EventCard
          key={event.id}
          event={event}
          now={now}
          onEdit={onEdit}
          onDelete={onDelete}
        />
      ))}

    </div>
  );
}

export default EventList;
