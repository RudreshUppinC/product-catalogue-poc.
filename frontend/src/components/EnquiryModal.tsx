import { FormEvent, useEffect, useState } from 'react';
import { api } from '../api/client';

interface EnquiryModalProps {
  productId: number;
  productTitle: string;
  onClose: () => void;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function EnquiryModal({ productId, productTitle, onClose }: EnquiryModalProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [onClose]);

  const validate = (): string | null => {
    if (!name.trim()) return 'Name is required.';
    if (!email.trim() || !EMAIL_PATTERN.test(email.trim())) {
      return 'Please enter a valid email address.';
    }
    if (phone.trim() && phone.trim().length > 40) {
      return 'Phone number must be 40 characters or fewer.';
    }
    if (!message.trim()) return 'Message is required.';
    return null;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);

    const validationError = validate();
    if (validationError) {
      setError(validationError);
      return;
    }

    setSubmitting(true);
    try {
      const res = await api.submitEnquiry({
        productId,
        name: name.trim(),
        email: email.trim(),
        phone: phone.trim() || undefined,
        message: message.trim(),
      });
      setSuccess(res.message);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to submit enquiry.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div
      className="modal-backdrop"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="modal-panel" role="dialog" aria-modal="true" aria-labelledby="enquiry-modal-title">
        <div className="modal-header">
          <h2 id="enquiry-modal-title" className="modal-title">
            Enquire: {productTitle}
          </h2>
          <button type="button" onClick={onClose} aria-label="Close" className="modal-close">
            ×
          </button>
        </div>

        {success ? (
          <div className="form-grid">
            <p className="alert alert-success" role="status">
              {success}
            </p>
            <button type="button" className="btn btn-primary" onClick={onClose}>
              Done
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="form-grid" noValidate>
            <div className="field">
              <label htmlFor="enquiry-name">Name *</label>
              <input
                id="enquiry-name"
                placeholder="Name *"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
            </div>
            <div className="field">
              <label htmlFor="enquiry-email">Email *</label>
              <input
                id="enquiry-email"
                type="email"
                placeholder="Email *"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>
            <div className="field">
              <label htmlFor="enquiry-phone">Phone (optional)</label>
              <input
                id="enquiry-phone"
                type="tel"
                placeholder="Phone (optional)"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
              />
            </div>
            <div className="field">
              <label htmlFor="enquiry-message">Message *</label>
              <textarea
                id="enquiry-message"
                placeholder="Message *"
                rows={4}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                required
              />
            </div>
            {error && (
              <p role="alert" className="alert alert-error">
                {error}
              </p>
            )}
            <button type="submit" className="btn btn-primary" disabled={submitting}>
              {submitting ? 'Sending...' : 'Submit Enquiry'}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
