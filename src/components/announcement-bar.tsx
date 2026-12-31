import { store } from "@/data/store";

const messages = [
  store.offerLabel,
  "Free delivery on 2+ bottles",
  "25% oil concentration",
  "Parfum-grade fragrances",
];

export function AnnouncementBar() {
  return (
    <div className="announcement" aria-label="Store offers">
      <div className="announcement__track">
        {[0, 1].map((copy) => (
          <div
            className="announcement__group"
            aria-hidden={copy === 1}
            key={copy}
          >
            {[0, 1, 2].map((repeat) =>
              messages.map((message, index) => (
                <span key={`${repeat}-${index}`}>
                  {message}
                  <i aria-hidden="true">✦</i>
                </span>
              )),
            )}
          </div>
        ))}
      </div>
    </div>
  );
}