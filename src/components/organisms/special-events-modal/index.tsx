import { useState } from "react";
import Modal from "react-bootstrap/Modal";

import { specialEvents } from "../../../constants/special-events";
import type { SpecialEvent } from "../../../types/event.types";

import SpecialEventCard from "../../molecules/special-event-card";
import SpecialEventDetails from "../special-event-details";

import { ModalGlobalStyles, SpecialEventsModalStyles } from "./styles";

interface SpecialEventsModalProps {
  onClose: () => void;
}

function SpecialEventsModal({ onClose }: SpecialEventsModalProps) {
  const [selectedEvent, setSelectedEvent] = useState<SpecialEvent | null>(null);

  const handleModalClose = () => {
    if (selectedEvent) {
      setSelectedEvent(null);
    } else {
      onClose();
    }
  };

  return (
    <>
      <ModalGlobalStyles />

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
          <SpecialEventsModalStyles>
            {!selectedEvent ? (
              <>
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

                  <span>
                    {String(specialEvents.length).padStart(2, "0")} ENTRIES
                  </span>
                </div>

                <div className="events-grid">
                  {specialEvents.map((event) => (
                    <SpecialEventCard
                      key={event.id}
                      event={event}
                      onSelect={setSelectedEvent}
                    />
                  ))}
                </div>

                <div className="archive-footer">
                  <span>CHRONOVA</span>

                  <span>EVERY SECOND HAS A STORY.</span>
                </div>
              </>
            ) : (
              <SpecialEventDetails
                event={selectedEvent}
                onBack={() => setSelectedEvent(null)}
              />
            )}
          </SpecialEventsModalStyles>
        </Modal.Body>
      </Modal>
    </>
  );
}

export default SpecialEventsModal;
