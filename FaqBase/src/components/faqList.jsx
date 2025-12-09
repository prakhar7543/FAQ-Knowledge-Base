import React, { useState } from "react";
import FaqItem from "./faqItem";

export default function FaqList({ list }) {
  return (
    <div className="listContainer">
      {list.map((item, idx) => (
        <FaqItem key={idx} item={item} />
      ))}
    </div>
  );
}
