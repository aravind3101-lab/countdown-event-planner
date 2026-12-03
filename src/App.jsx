
import { useState, useEffect } from "react";
import EventForm from "./components/EventForm";
import EventList from "./components/EventList";
import "./App.css";

function App() {
  // Store all events
  const [events, setEvents] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("events")) || [];
    } catch {
      return [];
    }
  });

  // Store current time
  const [now, setNow] = useState(Date.now());

  // Store event being edited
  const [editingEvent, setEditingEvent] = useState(null);

  // Update time every second
  useEffect(() => {
    const timer = setInterval(() => {
      setNow(Date.now());
    }, 1000);

    // Cleanup interval
    return () => clearInterval(timer);
  }, []);

  // Save events in localStorage
  useEffect(() => {
    localStorage.setItem("events", JSON.stringify(events));
  }, [events]);

  // Add or update event
  const handleSaveEvent = (eventData) => {
    if (editingEvent) {
      setEvents((prevEvents) =>
        prevEvents.map((event) =>
          event.id === editingEvent.id
            ? { ...eventData, id: event.id }
            : event
        )
      );

      setEditingEvent(null);
    } else {
      const newEvent = {
        ...eventData,
        id: Date.now().toString()
      };

      setEvents((prevEvents) => [...prevEvents, newEvent]);
    }
  };

  // Delete event
  const handleDeleteEvent = (id) => {
    setEvents((prevEvents) =>
      prevEvents.filter((event) => event.id !== id)
    );

    if (editingEvent?.id === id) {
      setEditingEvent(null);
    }
  };

  // Edit event
  const handleEditEvent = (event) => {
    setEditingEvent(event);

    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  };

  // Cancel editing
  const handleCancelEdit = () => {
    setEditingEvent(null);
  };

  // Sort events by date
  const sortedEvents = [...events].sort(
    (a, b) => new Date(a.dateTime) - new Date(b.dateTime)
  );

  return (
    <div className="app">
      <header className="header">
        <div className="header-icon">⏳</div>
        <h1>Countdown Event Planner</h1>
        <p>Every moment counts. Plan your special moments!</p>
      </header>

      <main className="container">

        <section className="form-section">
          <h2>
            {editingEvent ? "Edit Your Event" : "Create New Event"}
          </h2>

          <EventForm
            onSave={handleSaveEvent}
            editingEvent={editingEvent}
            onCancel={handleCancelEdit}
          />
        </section>

        <section className="events-section">
          <div className="section-heading">
            <h2>Your Events</h2>
            <span className="event-count">
              {events.length} {events.length === 1 ? "Event" : "Events"}
            </span>
          </div>

          <EventList
            events={sortedEvents}
            now={now}
            onEdit={handleEditEvent}
            onDelete={handleDeleteEvent}
          />
        </section>

      </main>

      <footer>
        <p>Made with ❤️ using React</p>
      </footer>
    </div>
  );
}

export default App;
