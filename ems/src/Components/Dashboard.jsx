import React, { useState, useEffect } from 'react';
import axios from 'axios';
import Navbar from './Navbar';

function Dashboard() {
  const api = import.meta.env.VITE_BASE_URL;
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage] = useState(6); // 6 cards per page (2 rows of 3)

  const fetchEvents = async () => {
    try {
      setLoading(true);
      const res = await axios.get(`${api}/events/`);
      setEvents(res.data);
    } catch (err) {
      console.error("Error fetching events:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchEvents();
  }, []);

  const formatDateTime = (dateString) => {
    return new Date(dateString).toLocaleString();
  };

  const getEventStatus = (startTime, endTime) => {
    const now = new Date();
    const start = new Date(startTime);
    const end = new Date(endTime);

    if (now < start) {
      return { status: 'Upcoming', class: 'bg-info text-white' };
    } else if (now >= start && now <= end) {
      return { status: 'Ongoing', class: 'bg-success text-white' };
    } else {
      return { status: 'Completed', class: 'bg-secondary text-white' };
    }
  };

  // Pagination calculations
  const indexOfLastEvent = currentPage * itemsPerPage;
  const indexOfFirstEvent = indexOfLastEvent - itemsPerPage;
  const currentEvents = events.slice(indexOfFirstEvent, indexOfLastEvent);

  const totalPages = Math.ceil(events.length / itemsPerPage);

  if (loading) {
    return (
      <>
        <Navbar />
        <div className="container mt-5">
          <div className="d-flex justify-content-center">
            <div className="spinner-border text-primary" role="status">
              <span className="visually-hidden">Loading...</span>
            </div>
          </div>
        </div>
      </>
    );
  }

  return (
    <>
      <Navbar />
      <div className="container mt-5">
        <div className="d-flex justify-content-between align-items-center mb-4">
          <h2 className="mb-0">Events Dashboard</h2>
          <span className="badge bg-primary fs-6">
            {events.length} Events
          </span>
        </div>

        {events.length === 0 ? (
          <div className="text-center mt-5">
            <div className="card shadow-sm">
              <div className="card-body py-5">
                <h4 className="text-muted">No Events Found</h4>
                <p className="text-muted">There are no events to display at the moment.</p>
              </div>
            </div>
          </div>
        ) : (
          <>
            <div className="row">
              {currentEvents.map((event) => {
                const eventStatus = getEventStatus(event.start_time, event.end_time);
                
                return (
                  <div key={event.id} className="col-lg-4 col-md-6 mb-4">
                    <div className="card h-100 shadow-sm border-0">
                      <div className="card-header d-flex justify-content-between align-items-center bg-white border-bottom">
                        <h5 className="card-title mb-0 text-truncate" title={event.name}>
                          {event.name}
                        </h5>
                        <span className={`badge ${eventStatus.class} px-2 py-1`}>
                          {eventStatus.status}
                        </span>
                      </div>
                      
                      <div className="card-body d-flex flex-column">
                        <div className="mb-3">
                          <div className="d-flex align-items-center mb-2">
                            <i className="fas fa-map-marker-alt text-danger me-2"></i>
                            <small className="text-muted">Location:</small>
                          </div>
                          <p className="mb-0 fw-medium">{event.location}</p>
                        </div>

                        <div className="mb-3">
                          <div className="d-flex align-items-center mb-2">
                            <i className="fas fa-calendar-start text-success me-2"></i>
                            <small className="text-muted">Start Time:</small>
                          </div>
                          <p className="mb-0 fw-medium">{formatDateTime(event.start_time)}</p>
                        </div>

                        <div className="mb-3">
                          <div className="d-flex align-items-center mb-2">
                            <i className="fas fa-calendar-times text-warning me-2"></i>
                            <small className="text-muted">End Time:</small>
                          </div>
                          <p className="mb-0 fw-medium">{formatDateTime(event.end_time)}</p>
                        </div>

                        <div className="mt-auto">
                          <div className="d-flex justify-content-between align-items-center">
                            <div className="d-flex align-items-center">
                              <i className="fas fa-users text-primary me-2"></i>
                              <span className="fw-bold text-primary">Max Capacity:</span>
                            </div>
                            <span className="badge bg-light text-dark fs-6 px-3 py-2">
                              {event.max_capacity}
                            </span>
                          </div>
                        </div>
                      </div>

                      <div className="card-footer bg-light border-top-0">
                        <small className="text-muted">
                          <i className="fas fa-hashtag me-1"></i>
                          Event ID: {event.id}
                        </small>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Pagination */}
            {totalPages > 1 && (
              <nav className="mt-4">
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
          </>
        )}
      </div>
    </>
  );
}

export default Dashboard;