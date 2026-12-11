import { useEffect, useState } from "react";

import type { SpecialEvent } from "../../../types/event.types";

import { SpecialEventDetailsStyles } from "./styles";

interface SpecialEventDetailsProps {
  event: SpecialEvent;
  onBack: () => void;
  onDelete: (eventId: number) => void;
}

interface TimeDifference {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

function getTimeDifference(milliseconds: number): TimeDifference {
  const totalSeconds = Math.floor(Math.abs(milliseconds) / 1000);

  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  return {
    days,
    hours,
    minutes,
    seconds,
  };
}

function SpecialEventDetails({
  event,
  onBack,
  onDelete,
}: SpecialEventDetailsProps) {
  const [currentTime, setCurrentTime] = useState(new Date());
  const [birthYear, setBirthYear] = useState("");
  const [showAge, setShowAge] = useState(false);

  const isLiveEvent = event.type === "memory" || event.type === "custom";

  useEffect(() => {
    if (!isLiveEvent) {
      return;
    }

    const interval = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);

    return () => clearInterval(interval);
  }, [isLiveEvent]);

  const getEventDate = () => {
    return new Date(`${event.date}T${event.time}:00`);
  };

  const getFormattedDate = () => {
    return getEventDate().toLocaleDateString("en-US", {
      month: "long",
      day: "2-digit",
      year: "numeric",
    });
  };

  const getAge = () => {
    const year = Number(birthYear);

    if (year === 1997) {
      return 70;
    }

    return new Date().getFullYear() - year;
  };

  const handleBirthday = () => {
    const year = Number(birthYear);

    if (
      !birthYear ||
      !Number.isInteger(year) ||
      year < 1900 ||
      year > new Date().getFullYear()
    ) {
      return;
    }

    setShowAge(true);
  };

  const eventDate =
    event.type === "memory" || event.type === "custom" ? getEventDate() : null;

  const timeDifference =
    eventDate && !Number.isNaN(eventDate.getTime())
      ? eventDate.getTime() - currentTime.getTime()
      : null;

  const isFutureEvent = timeDifference !== null && timeDifference > 0;

  const elapsedTime =
    timeDifference !== null ? getTimeDifference(timeDifference) : null;

  return (
    <SpecialEventDetailsStyles>
      <div className="stars">
        <span>✦</span>
        <span>✧</span>
        <span>✦</span>
        <span>✧</span>
        <span>✦</span>
        <span>✧</span>
      </div>

      <div className="details-content">
        <button className="back-button" type="button" onClick={onBack}>
          ← Back to archive
        </button>

        {event.type === "historical" && (
          <div className="event-content historical">
            <div className="event-symbol">{event.icon}</div>

            <span className="event-label">A HISTORIC MOMENT</span>

            <h2>{event.title}</h2>

            <p className="event-description">{event.description}</p>

            <div className="historical-time">
              <span className="time-label">THE MOMENT</span>

              <strong>{event.time}</strong>

              <span>{getFormattedDate()}</span>
            </div>

            <div className="sunrise">
              <div className="sun"></div>
              <div className="horizon"></div>
            </div>

            <p className="event-message">
              A moment that will always be remembered.
            </p>
          </div>
        )}

        {event.type === "memory" && (
          <div className="event-content memory">
            <div className="event-symbol">{event.icon}</div>

            <span className="event-label">A LEGENDARY MEETING</span>

            <h2>{event.title}</h2>

            <p className="event-description">{event.description}</p>

            <div className="memory-clock">
              <span>THE MOMENT</span>

              <strong>{event.time}</strong>

              <small>{getFormattedDate().toUpperCase()}</small>
            </div>

            <div className="elapsed-container">
              <p>Time since that moment</p>

              {elapsedTime && !isFutureEvent ? (
                <div className="elapsed-grid">
                  <div>
                    <strong>{elapsedTime.days}</strong>
                    <span>Days</span>
                  </div>

                  <div>
                    <strong>{elapsedTime.hours}</strong>
                    <span>Hours</span>
                  </div>

                  <div>
                    <strong>{elapsedTime.minutes}</strong>
                    <span>Minutes</span>
                  </div>

                  <div>
                    <strong>{elapsedTime.seconds}</strong>
                    <span>Seconds</span>
                  </div>
                </div>
              ) : (
                <p className="waiting-message">
                  This moment is still waiting for us...
                </p>
              )}
            </div>

            <p className="event-message">
              Some moments deserve their own place in time.
            </p>
          </div>
        )}

        {event.type === "birthday" && (
          <div className="event-content birthday">
            <div className="birthday-stars">✦ ✧ ✦</div>

            <span className="event-label">A SPECIAL CELEBRATION</span>

            <h2>{event.title}</h2>

            <p className="event-description">{event.description}</p>

            <div className="birthday-decoration">🎂</div>

            <div className="birthday-form">
              <label htmlFor="birth-year">Enter birth year</label>

              <input
                id="birth-year"
                type="number"
                min="1900"
                max={new Date().getFullYear()}
                step="1"
                placeholder="Example: 1997"
                value={birthYear}
                onChange={(inputEvent) => {
                  setBirthYear(inputEvent.target.value);
                  setShowAge(false);
                }}
              />

              <button type="button" onClick={handleBirthday}>
                Reveal the surprise
              </button>
            </div>

            {showAge && (
              <div className="age-result">
                <span>Surprise! 🎉</span>

                <strong>{getAge()}</strong>

                <p>Years of experience and wisdom!</p>
              </div>
            )}

            <p className="event-message">
              Another year, another reason to celebrate.
            </p>
          </div>
        )}

        {event.type === "custom" && (
          <div className="event-content memory">
            <div className="event-symbol">{event.icon}</div>

            <span className="event-label">{event.badge.toUpperCase()}</span>

            <h2>{event.title}</h2>

            <p className="event-description">{event.description}</p>

            <div className="memory-clock">
              <span>YOUR SPECIAL MOMENT</span>

              <strong>{event.time}</strong>

              <small>{getFormattedDate().toUpperCase()}</small>
            </div>

            <div className="elapsed-container">
              <p>
                {isFutureEvent
                  ? "Time remaining until this moment"
                  : "Time since this moment"}
              </p>

              {elapsedTime && (
                <div className="elapsed-grid">
                  <div>
                    <strong>{elapsedTime.days}</strong>
                    <span>Days</span>
                  </div>

                  <div>
                    <strong>{elapsedTime.hours}</strong>
                    <span>Hours</span>
                  </div>

                  <div>
                    <strong>{elapsedTime.minutes}</strong>
                    <span>Minutes</span>
                  </div>

                  <div>
                    <strong>{elapsedTime.seconds}</strong>
                    <span>Seconds</span>
                  </div>
                </div>
              )}
            </div>

            <p className="event-message">
              Every moment has a story worth keeping.
            </p>

            <button
              className="delete-button"
              type="button"
              onClick={() => onDelete(event.id)}
            >
              Delete this capsule
            </button>
          </div>
        )}
      </div>
    </SpecialEventDetailsStyles>
  );
}

export default SpecialEventDetails;
