import {
  Box,
  Container,
  Divider,
  Grid,
  IconButton,
  Stack,
  Typography,
} from '@mui/material';
import { Email, Facebook, Instagram, LocationOn, Phone } from '@mui/icons-material';
import { Link } from 'react-router-dom';
import './footer.css';

const quickLinks = [
  { name: 'About', path: '/about' },
  { name: 'The approach', path: '/our-approach' },
  { name: 'Services', path: '/services' },
  { name: 'How we can help', path: '/how-we-can-help' },
  { name: 'FAQs', path: '/faq' },
  { name: 'Contact', path: '/contact' },
];

const Footer = () => (
  <Box
    component="footer"
    sx={{
      mt: { xs: 7, md: 10 },
      pt: { xs: 6, md: 8 },
      pb: 3,
      color: 'text.primary',
      bgcolor: '#F0F4FA',
      borderTop: '1px solid rgba(38, 54, 74, 0.08)',
    }}
  >
    <Container maxWidth="lg">
      <Grid container spacing={{ xs: 4, md: 6 }}>
        <Grid size={{ xs: 12, md: 5 }}>
          <Typography variant="h5" component="h2" sx={{ fontWeight: 700, mb: 1 }}>
            Seen Futures
          </Typography>
          <Typography color="text.secondary" sx={{ maxWidth: 390, mb: 2.5 }}>
            Compassionate, play-based support for autistic children and their families.
            Every child deserves to feel seen, safe and supported.
          </Typography>
          <Stack direction="row" spacing={1}>
            <IconButton
              component="a"
              href="https://www.facebook.com/share/16U9W6RrUY/?mibextid=wwXIfr"
              target="_blank"
              rel="noreferrer"
              aria-label="Seen Futures on Facebook"
              sx={{ color: 'primary.dark', bgcolor: 'rgba(100, 149, 237, 0.1)' }}
            >
              <Facebook />
            </IconButton>
            <IconButton
              component="a"
              href="https://www.instagram.com/seenfutures?igsh=MW53d2x6ZTJ4ZnpqZQ=="
              target="_blank"
              rel="noreferrer"
              aria-label="Seen Futures on Instagram"
              sx={{ color: 'primary.dark', bgcolor: 'rgba(100, 149, 237, 0.1)' }}
            >
              <Instagram />
            </IconButton>
          </Stack>
        </Grid>

        <Grid size={{ xs: 12, sm: 6, md: 3 }}>
          <Typography variant="h6" component="h2" sx={{ mb: 2 }}>
            Explore
          </Typography>
          <Stack spacing={1.25}>
            {quickLinks.map((item) => (
              <Link key={item.path} to={item.path} className="footer-link">
                {item.name}
              </Link>
            ))}
          </Stack>
        </Grid>

        <Grid size={{ xs: 12, sm: 6, md: 4 }}>
          <Typography variant="h6" component="h2" sx={{ mb: 2 }}>
            Get in touch
          </Typography>
          <Stack spacing={1.75}>
            <Stack direction="row" spacing={1.25} alignItems="flex-start">
              <Phone sx={{ color: 'primary.dark', fontSize: 20, mt: 0.25 }} />
              <Box component="a" href="tel:07494717859" className="footer-contact-link">
                07494 717859
              </Box>
            </Stack>
            <Stack direction="row" spacing={1.25} alignItems="flex-start">
              <Email sx={{ color: 'primary.dark', fontSize: 20, mt: 0.25 }} />
              <Box
                component="a"
                href="mailto:seenfutures.edinburgh@gmail.com"
                className="footer-contact-link"
              >
                seenfutures.edinburgh@gmail.com
              </Box>
            </Stack>
            <Stack direction="row" spacing={1.25} alignItems="flex-start">
              <LocationOn sx={{ color: 'primary.dark', fontSize: 20, mt: 0.25 }} />
              <Typography color="text.secondary">
                Edinburgh and West Lothian, Scotland
              </Typography>
            </Stack>
          </Stack>
        </Grid>
      </Grid>

      <Divider sx={{ my: 4, borderColor: 'rgba(38, 54, 74, 0.12)' }} />

      <Stack
        direction={{ xs: 'column', md: 'row' }}
        justifyContent="space-between"
        alignItems={{ xs: 'flex-start', md: 'center' }}
        spacing={2}
      >
        <Typography variant="body2" color="text.secondary">
          © {new Date().getFullYear()} Seen Futures Autism Therapy. All rights reserved.
        </Typography>
        <Stack
          direction={{ xs: 'column', sm: 'row' }}
          spacing={{ xs: 1, sm: 2.5 }}
          sx={{ alignItems: { xs: 'flex-start', sm: 'center' } }}
        >
          <Link to="/privacy" className="footer-link">
            Privacy
          </Link>
          <Link to="/terms" className="footer-link">
            Terms & Conditions
          </Link>
          <Link to="/accessibility" className="footer-link">
            Accessibility
          </Link>
        </Stack>
      </Stack>
    </Container>
  </Box>
);

export default Footer;
