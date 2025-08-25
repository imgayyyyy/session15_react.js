import React, { useState } from 'react';

function ColorForm() {
  const [color, setColor] = useState('#000000');
  const [submittedColor, setSubmittedColor] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmittedColor(color);
    console.log('Submitted Color:', color);
  };

  return (
    <div>
      {submittedColor ? (
        <h2>Color: {submittedColor}</h2>
      ) : (
        <h2>Color:</h2>
      )}

      <form onSubmit={handleSubmit}>
        <p>Form</p>
        <label>
          Màu sắc
          <input
            type="color"
            value={color}
            onChange={(e) => setColor(e.target.value)}
          />
        </label>
        <br />
        <button type="submit">Submit</button>
      </form>
    </div>
  );
}

export default ColorForm;
