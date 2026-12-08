import { Box, Card, Container, Typography } from '@mui/material';
import ContactForm from '../components/ContactForm';

function Contact() {
  return (
    <Box
      sx={{
        minHeight: 'auto',
        py: { xs: 4, md: 8 },
        px: { xs: 2, sm: 3, md: 4 },
      }}
    >
      <Container maxWidth="md">
        <Box sx={{ textAlign: 'center', mb: 6 }}>
          <Typography variant="h2" component="h1" gutterBottom sx={{ fontWeight: 700 }}>
            Contact Us
          </Typography>
          <Typography variant="h5" color="text.secondary">
            We'll contact you as soon as possible to discuss how we can help
          </Typography>
        </Box>

        <Card
          sx={{
            p: { xs: 2.5, sm: 4, md: 5 },
            borderRadius: 3,
            boxShadow: '0 12px 40px rgba(44, 62, 80, 0.10)',
            border: '1px solid',
            borderColor: 'divider',
          }}
        >
          <ContactForm />
        </Card>
      </Container>
    </Box>
  );
}

export default Contact;
