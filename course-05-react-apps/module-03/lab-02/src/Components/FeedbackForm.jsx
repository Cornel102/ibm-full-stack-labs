import { useState } from 'react';
import './FeedbackForm.css';

const FeedbackForm = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    feedback: '',
    rating: '',
  });

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    const confirmationMessage = [
      `Name: ${formData.name}`,
      `Email: ${formData.email}`,
      `Feedback: ${formData.feedback}`,
      `Rating: ${formData.rating}`,
    ].join('\n');

    const isConfirmed = window.confirm(
      `Please confirm your details:\n\n${confirmationMessage}`
    );

    if (isConfirmed) {
      console.log('Submitting feedback:', formData);
      setFormData({
        name: '',
        email: '',
        feedback: '',
        rating: '',
      });
      alert('Thank you for your valuable feedback!');
    }
  };

  return (
    <>
      <nav>
        <h2>Tell Us What You Think</h2>
      </nav>

      <form onSubmit={handleSubmit} className="feedback-form">
        <h2>We&apos;d Love to Hear From You!</h2>
        <p>Please share your feedback with us.</p>

        <input
          type="text"
          name="name"
          placeholder="Your Name"
          value={formData.name}
          onChange={handleChange}
          required
        />

        <input
          type="email"
          name="email"
          placeholder="Your Email"
          value={formData.email}
          onChange={handleChange}
          required
        />

        <textarea
          name="feedback"
          placeholder="Your Feedback"
          value={formData.feedback}
          onChange={handleChange}
          required
        />

        <div
          style={{
            display: 'flex',
            gap: '10px',
            flexDirection: 'column',
          }}
        >
          <span>Rate Us:</span>
          {[1, 2, 3, 4, 5].map((value) => {
            const ratingValue = String(value);
            return (
              <label key={ratingValue}>
                <input
                  type="radio"
                  name="rating"
                  value={ratingValue}
                  checked={formData.rating === ratingValue}
                  onChange={handleChange}
                />{' '}
                {ratingValue}
              </label>
            );
          })}
        </div>

        <button type="submit">Submit Feedback</button>
      </form>
    </>
  );
};

export default FeedbackForm;