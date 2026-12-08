import { useEffect, useState } from 'react';
import emailjs from '@emailjs/browser';
import { Alert, Button, Grid, Snackbar, Stack, TextField } from '@mui/material';

const emptyForm = {
  parentName: '',
  phone: '',
  email: '',
  childName: '',
  message: '',
};

function ContactForm({ compact = false }) {
  const [formData, setFormData] = useState(emptyForm);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [showError, setShowError] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [formErrors, setFormErrors] = useState({});

  useEffect(() => {
    emailjs.init(process.env.REACT_APP_EMAILJS_PUBLIC_KEY);
  }, []);

  const handleInputChange = (field) => (event) => {
    setFormData((previous) => ({ ...previous, [field]: event.target.value }));
    if (formErrors[field]) {
      setFormErrors((previous) => ({ ...previous, [field]: '' }));
    }
  };

  const validateForm = () => {
    const errors = {};

    if (!formData.parentName.trim()) {
      errors.parentName = 'Your name is required';
    }

    if (!formData.phone.trim()) {
      errors.phone = 'Phone number is required';
    } else if (!/^[+\d\s\-()]+$/.test(formData.phone)) {
      errors.phone = 'Please enter a valid phone number';
    }

    if (!formData.email.trim()) {
      errors.email = 'Email address is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      errors.email = 'Please enter a valid email address';
    }

    if (!formData.message.trim()) {
      errors.message = 'Please briefly describe how we can help';
    }

    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (!validateForm()) return;

    setIsSubmitting(true);
    try {
      const serviceId = 'service_bh92rw9';
      const publicKey = process.env.REACT_APP_EMAILJS_PUBLIC_KEY;
      const templateParams = {
        parent_name: formData.parentName,
        email: formData.email,
        phone: formData.phone,
        child_name: formData.childName,
        message: formData.message,
        to: 'seenfutures.edinburgh@gmail.com',
        to_email: 'seenfutures.edinburgh@gmail.com',
        name: formData.parentName,
        to_name: 'Seen Futures Team',
        reply_to: formData.email,
        recipient: 'seenfutures.edinburgh@gmail.com',
      };

      await emailjs.send(
        serviceId,
        process.env.REACT_APP_EMAILJS_TEMPLATE_ID_CONTACT,
        templateParams,
        publicKey
      );

      const autoReplyParams = {
        name: formData.parentName,
        to_name: formData.parentName,
        child_name: formData.childName,
        email: formData.email,
        from_email: 'seenfutures.edinburgh@gmail.com',
        from_name: 'Seen Futures Team',
        reply_to: 'seenfutures.edinburgh@gmail.com',
      };

      await emailjs.send(
        serviceId,
        process.env.REACT_APP_EMAILJS_TEMPLATE_ID_AUTOREPLY,
        autoReplyParams,
        publicKey
      );

      setFormData(emptyForm);
      setFormErrors({});
      setShowSuccess(true);
    } catch (error) {
      console.error('Error sending contact form:', error);
      setErrorMessage(error.text || error.message || 'Failed to send email. Please try again.');
      setShowError(true);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      <form onSubmit={handleSubmit}>
        <Grid container spacing={compact ? 2 : 3}>
          <Grid size={12}>
            <TextField
              fullWidth
              label="Your Name"
              name="parentName"
              value={formData.parentName}
              onChange={handleInputChange('parentName')}
              error={Boolean(formErrors.parentName)}
              helperText={formErrors.parentName}
              required
            />
          </Grid>
          <Grid size={{ xs: 12, sm: 6 }}>
            <TextField
              fullWidth
              label="Phone Number"
              name="phone"
              value={formData.phone}
              onChange={handleInputChange('phone')}
              error={Boolean(formErrors.phone)}
              helperText={formErrors.phone}
              required
            />
          </Grid>
          <Grid size={{ xs: 12, sm: 6 }}>
            <TextField
              fullWidth
              label="Email"
              name="email"
              type="email"
              value={formData.email}
              onChange={handleInputChange('email')}
              error={Boolean(formErrors.email)}
              helperText={formErrors.email}
              required
            />
          </Grid>
          <Grid size={12}>
            <TextField
              fullWidth
              label="Child's Name"
              name="childName"
              value={formData.childName}
              onChange={handleInputChange('childName')}
            />
          </Grid>
          <Grid size={12}>
            <TextField
              fullWidth
              label={compact ? 'How can we help?' : 'Please give a brief summary of how we can help'}
              name="message"
              multiline
              rows={compact ? 3 : 4}
              value={formData.message}
              onChange={handleInputChange('message')}
              error={Boolean(formErrors.message)}
              helperText={
                formErrors.message ||
                (compact ? 'Please give a brief summary of how we can help.' : '')
              }
              required
            />
          </Grid>
          <Grid size={12} sx={{ textAlign: 'center', mt: compact ? 0 : 1 }}>
            <Stack direction="row" justifyContent="center">
              <Button
                type="submit"
                variant="contained"
                size="large"
                disabled={isSubmitting}
                fullWidth={compact}
                sx={{ px: 4, py: 1.5, fontSize: '1.1rem' }}
              >
                {isSubmitting ? 'Sending…' : 'Send Message'}
              </Button>
            </Stack>
          </Grid>
        </Grid>
      </form>

      <Snackbar
        open={showSuccess}
        autoHideDuration={6000}
        onClose={() => setShowSuccess(false)}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
      >
        <Alert onClose={() => setShowSuccess(false)} severity="success" sx={{ width: '100%' }}>
          Your message has been sent successfully!
        </Alert>
      </Snackbar>
      <Snackbar
        open={showError}
        autoHideDuration={6000}
        onClose={() => setShowError(false)}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
      >
        <Alert onClose={() => setShowError(false)} severity="error" sx={{ width: '100%' }}>
          {errorMessage || 'There was an error sending your message. Please try again.'}
        </Alert>
      </Snackbar>
    </>
  );
}

export default ContactForm;
