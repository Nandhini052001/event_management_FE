import React, { useState, useEffect } from "react";
import axios from "axios";
import Navbar from "./Navbar";
import swal from "sweetalert2";

function Attendees() {
  const api = import.meta.env.VITE_BASE_URL;
  const [attendeeData, setAttendeeData] = useState({
    name: "",
    email: "",
    event_id: "",
  });
  const [attendees, setAttendees] = useState([]);
  const [filteredAttendees, setFilteredAttendees] = useState([]);
  const [events, setEvents] = useState([]);
  const [selectedEventFilter, setSelectedEventFilter] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage] = useState(5); 

  const fetchEvents = async () => {
    try {
      const res = await axios.get(`${api}/events/`);
      setEvents(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const fetchAllAttendees = async () => {
    try {
      const res = await axios.get(`${api}/events/attendees/`); 
      setAttendees(res.data);
      setFilteredAttendees(res.data);
    } catch (err) {
      console.error(err);
    }
  };


  const fetchAttendeesByEvent = async (eventId) => {
    try {
      const res = await axios.get(`${api}/events/${eventId}/attendees`);
      setFilteredAttendees(res.data);
      setCurrentPage(1); 
    } catch (err) {
      console.error(err);
      setFilteredAttendees([]);
    }
  };

  useEffect(() => {
    fetchEvents();
    fetchAllAttendees();
  }, []);

  const handleChange = (e) => {
    setAttendeeData({ ...attendeeData, [e.target.name]: e.target.value });
  };

  const handleEventFilterChange = (e) => {
    const eventId = e.target.value;
    setSelectedEventFilter(eventId);
    
    if (eventId === "") {
   
      setFilteredAttendees(attendees);
    } else {
     
      fetchAttendeesByEvent(eventId);
    }
    setCurrentPage(1); 
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post(
        `${api}/events/${attendeeData.event_id}/register`,
        {
          name: attendeeData.name,
          email: attendeeData.email,
        }
      );
   
      swal.fire("Success", "Attendee registered successfully!", "success").then(() => {
        window.location.reload();
      });
      
    } catch (err) {
      console.error(err);
      swal.fire("Error", err.response?.data?.detail || "Error registering attendee", "error");
    }
  };


  const indexOfLastAttendee = currentPage * itemsPerPage;
  const indexOfFirstAttendee = indexOfLastAttendee - itemsPerPage;
  const currentAttendees = filteredAttendees.slice(indexOfFirstAttendee, indexOfLastAttendee);

  const totalPages = Math.ceil(filteredAttendees.length / itemsPerPage);

  return (
    <>
      <Navbar/>
      <div className="container mt-5">
        <div className="card shadow-lg">
          <div className="card-header d-flex justify-content-between align-items-center">
            <div className="d-flex align-items-center gap-3">
              <h4 className="mb-0">
                Attendees 
                <span className="badge bg-primary ms-2">
                  {filteredAttendees.length}
                </span>
              </h4>
         
              <select
                className="form-select"
                style={{ width: "250px" }}
                value={selectedEventFilter}
                onChange={handleEventFilterChange}
              >
                <option value="">All Events</option>
                {events.map((event) => (
                  <option key={event.id} value={event.id}>
                    {event.name}
                  </option>
                ))}
              </select>
            </div>

            <button
              type="button"
              className="btn btn-primary"
              data-bs-toggle="modal"
              data-bs-target="#addAttendeeModal"
            >
              + Add Attendee
            </button>
          </div>

          <div className="card-body">
            <table className="table table-bordered table-striped">
              <thead className="table-dark">
                <tr>
                  <th>ID</th>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Event</th>
                  <th>Registered At</th>
                </tr>
              </thead>
              <tbody>
                {currentAttendees.length > 0 ? (
                  currentAttendees.map((att) => (
                    <tr key={att.id}>
                      <td>{att.id}</td>
                      <td>{att.name}</td>
                      <td>{att.email}</td>
                      <td>{att.event?.name}</td>
                      <td>{new Date(att.registered_at).toLocaleString()}</td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="5" className="text-center">
                      {selectedEventFilter ? 
                        "No attendees found for selected event" : 
                        "No attendees found"
                      }
                    </td>
                  </tr>
                )}
              </tbody>
            </table>

          
            {totalPages > 1 && (
              <nav>
                <ul className="pagination justify-content-center">
                  <li className={`page-item ${currentPage === 1 ? "disabled" : ""}`}>
                    <button
                      className="page-link"
                      onClick={() => setCurrentPage(currentPage - 1)}
                    >
                      Previous
                    </button>
                  </li>

                  {Array.from({ length: totalPages }, (_, i) => (
                    <li
                      key={i}
                      className={`page-item ${currentPage === i + 1 ? "active" : ""}`}
                    >
                      <button 
                        className="page-link" 
                        onClick={() => setCurrentPage(i + 1)}
                      >
                        {i + 1}
                      </button>
                    </li>
                  ))}

                  <li className={`page-item ${currentPage === totalPages ? "disabled" : ""}`}>
                    <button
                      className="page-link"
                      onClick={() => setCurrentPage(currentPage + 1)}
                    >
                      Next
                    </button>
                  </li>
                </ul>
              </nav>
            )}
          </div>
        </div>

 
        <div
          className="modal fade"
          id="addAttendeeModal"
          tabIndex="-1"
          aria-labelledby="addAttendeeModalLabel"
          aria-hidden="true"
        >
          <div className="modal-dialog">
            <div className="modal-content">
              <form onSubmit={handleSubmit}>
                <div className="modal-header">
                  <h5 className="modal-title" id="addAttendeeModalLabel">
                    Add Attendee
                  </h5>
                  <button
                    type="button"
                    className="btn-close"
                    data-bs-dismiss="modal"
                    aria-label="Close"
                  ></button>
                </div>

                <div className="modal-body">
                  <div className="mb-3">
                    <label className="form-label">Select Event</label>
                    <select
                      className="form-select"
                      name="event_id"
                      value={attendeeData.event_id}
                      onChange={handleChange}
                      required
                    >
                      <option value="">-- Select Event --</option>
                      {events.map((event) => (
                        <option key={event.id} value={event.id}>
                          {event.name}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="mb-3">
                    <label className="form-label">Name</label>
                    <input
                      type="text"
                      className="form-control"
                      name="name"
                      value={attendeeData.name}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <div className="mb-3">
                    <label className="form-label">Email</label>
                    <input
                      type="email"
                      className="form-control"
                      name="email"
                      value={attendeeData.email}
                      onChange={handleChange}
                      required
                    />
                  </div>
                </div>

                <div className="modal-footer">
                  <button
                    type="button"
                    className="btn btn-secondary"
                    data-bs-dismiss="modal"
                  >
                    Close
                  </button>
                  <button type="submit" className="btn btn-primary">
                    Register Attendee
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default Attendees;