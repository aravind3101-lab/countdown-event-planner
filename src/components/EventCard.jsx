
function EventCard({ event, now, onEdit, onDelete }) {

  // Calculate remaining time
  const calculateTime = () => {
    const targetTime = new Date(event.dateTime).getTime();
    const difference = targetTime - now;

    if (difference <= 0) {
      return null;
    }

    const days = Math.floor(
      difference / (1000 * 60 * 60 * 24)
    );

    const hours = Math.floor(
      (difference / (1000 * 60 * 60)) % 24
    );

    const minutes = Math.floor(
      (difference / (1000 * 60)) % 60
    );

    const seconds = Math.floor(
      (difference / 1000) % 60
    );

    return { days, hours, minutes, seconds };
  };

  const remaining = calculateTime();

  const formattedDate = new Date(event.dateTime).toLocaleString(
    "en-IN",
    {
      dateStyle: "medium",
      timeStyle: "short"
    }
  );

  return (
    <div className="event-card">

      <div className="event-top">
        <div>
          <h3>{event.name}</h3>
          <p className="event-date">📅 {formattedDate}</p>
        </div>

        <div className="event-actions">
          <button
            className="edit-btn"
            onClick={() => onEdit(event)}
          >
            ✏️
          </button>

          <button
            className="delete-btn"
            onClick={() => onDelete(event.id)}
          >
            🗑️
          </button>
        </div>
      </div>

      {remaining ? (

        <>
          <p className="countdown-label">
            Time Remaining
          </p>

          <div className="countdown">

            <div className="time-box">
              <span>{remaining.days}</span>
              <small>Days</small>
            </div>

            <div className="time-box">
              <span>{String(remaining.hours).padStart(2, "0")}</span>
              <small>Hours</small>
            </div>

            <div className="time-box">
              <span>{String(remaining.minutes).padStart(2, "0")}</span>
              <small>Minutes</small>
            </div>

            <div className="time-box">
              <span>{String(remaining.seconds).padStart(2, "0")}</span>
              <small>Seconds</small>
            </div>

          </div>
        </>

      ) : (

        <div className="event-status">
          🎉 Event has started or its scheduled time has passed!
        </div>

      )}

    </div>
  );
}

export default EventCard;
