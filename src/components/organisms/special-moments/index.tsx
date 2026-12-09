import { useState } from "react";

import SpecialEventsModal from "../special-events-modal";

import { SpecialMomentsStyles } from "./styles";

function SpecialMoments() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <SpecialMomentsStyles>
      <button
        className="special-moments-button"
        type="button"
        aria-haspopup="dialog"
        onClick={() => setIsOpen(true)}
      >
        <span className="button-icon">✦</span>

        <span>
          <strong>Time Capsule</strong>
          <small>Moments worth remembering</small>
        </span>

        <span className="button-arrow">↗</span>
      </button>

      {isOpen && <SpecialEventsModal onClose={() => setIsOpen(false)} />}
    </SpecialMomentsStyles>
  );
}

export default SpecialMoments;
