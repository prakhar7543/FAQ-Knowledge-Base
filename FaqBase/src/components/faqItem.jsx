import React, { useState } from "react";

export default function FaqItem({ item }) {
  let [open, setOpen] = useState(false);

  return (
    <div
      className="faqItemContainer"
      style={{ cursor: "pointer", margin: "10px 0px", backgroundColor: 'whitesmoke' }}
    >
      <div className="faqQuestion" onClick={() => setOpen(!open)}>
        {item.question}

        {open && (
          <p
            className="faqAnswer"
            style={{ textAlign: "start", fontWeight: 400, margin: "5px 0px" }}
          >
            {item.answer}
          </p>
        )}
      </div>
    </div>
  );
}
