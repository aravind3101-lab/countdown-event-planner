
import { useState, useEffect } from "react";

function EventForm({ onSave, editingEvent, onCancel }) {

  const [eventName, setEventName] = useState("");
  const [dateTime, setDateTime] = useState("");
  const [error, setError] = useState("");

  // Convert current time into datetime-local format
  const getCurrentDateTime = () => {
    const date = new Date();
    const offset = date.getTimezoneOffset() * 60000;

    return new Date(date.getTime() - offset)
      .toISOString()
      .slice(0, 16);
  };

  // Load existing event when editing
  useEffect(() => {
    if (editingEvent) {
      setEventName(editingEvent.name);
      setDateTime(editingEvent.dateTime);
      setError("");
    } else {
      setEventName("");
      setDateTime("");
      setError("");
    }
  }, [editingEvent]);

  // Handle form submission
  const handleSubmit = (e) => {
    e.preventDefault();

    if (!eventName.trim() || !dateTime) {
      setError("Please enter event name and date/time.");
      return;
    }

    if (new Date(dateTime).getTime() <= Date.now()) {
      setError("Please select a future date and time.");
      return;
    }

    onSave({
      name: eventName.trim(),
      dateTime: dateTime
    });

    setEventName("");
    setDateTime("");
    setError("");
  };

  return (
    <form onSubmit={handleSubmit} className="event-form">

      <div className="form-group">
        <label>Event Name</label>

        <input
          type="text"
          placeholder="Example: Birthday, Wedding..."
          value={eventName}
          onChange={(e) => setEventName(e.target.value)}
        />
      </div>

      <div className="form-group">
        <label>Event Date & Time</label>

        <input
          type="datetime-local"
          min={getCurrentDateTime()}
          value={dateTime}
          onChange={(e) => setDateTime(e.target.value)}
        />
      </div>

      {error && <p className="error">{error}</p>}

      <div className="form-buttons">

        <button type="submit" className="primary-btn">
          {editingEvent ? "Update Event" : "Add Event"}
        </button>

        {editingEvent && (
          <button
            type="button"
            className="cancel-btn"
            onClick={onCancel}
          >
            Cancel
          </button>
        )}

      </div>

    </form>
  );
}

export default EventForm;
