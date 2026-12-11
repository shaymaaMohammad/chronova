import { useState } from "react";
import Modal from "react-bootstrap/Modal";

import { specialEvents } from "../../../constants/special-events";

import type { SpecialEvent } from "../../../types/event.types";

import SpecialEventCard from "../../molecules/special-event-card";
import SpecialEventDetails from "../special-event-details";
import SpecialEventForm from "../special-event-form";

import {
  getCustomEvents,
  saveCustomEvent,
  deleteCustomEvent,
} from "../../../helpers/custom-events";

import { SpecialEventsModalStyles } from "./styles";

interface SpecialEventsModalProps {
  onClose: () => void;
}

function SpecialEventsModal({ onClose }: SpecialEventsModalProps) {
  const [selectedEvent, setSelectedEvent] = useState<SpecialEvent | null>(null);

  const [customEvents, setCustomEvents] =
    useState<SpecialEvent[]>(getCustomEvents);

  const [showForm, setShowForm] = useState(false);

  const allEvents = [...specialEvents, ...customEvents];

  const handleModalClose = () => {
    if (showForm) {
      setShowForm(false);
      return;
    }

    if (selectedEvent) {
      setSelectedEvent(null);
      return;
    }

    onClose();
  };

  const handleSaveEvent = (event: SpecialEvent) => {
    saveCustomEvent(event);

    setCustomEvents((previousEvents) => [
      ...previousEvents.filter((item) => item.id !== event.id),
      event,
    ]);

    setShowForm(false);
  };

  const handleDeleteEvent = (eventId: number) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this time capsule?",
    );

    if (!confirmed) {
      return;
    }

    deleteCustomEvent(eventId);

    setCustomEvents((previousEvents) =>
      previousEvents.filter((event) => event.id !== eventId),
    );

    setSelectedEvent(null);
  };

  return (
    <>
      <Modal
        show
        onHide={handleModalClose}
        aria-label="Chronova time capsule"
        centered
        size="xl"
        scrollable
        keyboard
        backdrop="static"
        dialogClassName="midnight-modal-dialog"
        contentClassName="midnight-modal-content"
        backdropClassName="midnight-modal-backdrop"
      >
        <Modal.Body>
          {showForm ? (
            <SpecialEventForm
              onSave={handleSaveEvent}
              onCancel={() => setShowForm(false)}
            />
          ) : selectedEvent ? (
            <SpecialEventDetails
              event={selectedEvent}
              onBack={() => setSelectedEvent(null)}
              onDelete={handleDeleteEvent}
            />
          ) : (
            <SpecialEventsModalStyles>
              <div className="archive-header">
                <div className="header-content">
                  <span className="eyebrow">CHRONOVA / PRIVATE ARCHIVE</span>

                  <h2>
                    Moments
                    <br />
                    <span>Worth Keeping.</span>
                  </h2>

                  <p>A collection of moments, preserved beyond time.</p>
                </div>

                <button
                  className="close-button"
                  type="button"
                  onClick={onClose}
                  aria-label="Close modal"
                >
                  ×
                </button>
              </div>

              <div className="archive-info">
                <span>THE COLLECTION</span>

                <span>{String(allEvents.length).padStart(2, "0")} ENTRIES</span>
              </div>

              <div className="events-grid">
                {allEvents.map((event) => (
                  <SpecialEventCard
                    key={`${event.type}-${event.id}`}
                    event={event}
                    onSelect={setSelectedEvent}
                  />
                ))}
              </div>

              <button
                type="button"
                className="create-capsule-button"
                onClick={() => setShowForm(true)}
              >
                <span>+</span>
                Create a Time Capsule
              </button>

              <div className="archive-footer">
                <span>CHRONOVA</span>
                <span>EVERY SECOND HAS A STORY.</span>
              </div>
            </SpecialEventsModalStyles>
          )}
        </Modal.Body>
      </Modal>
    </>
  );
}

export default SpecialEventsModal;
