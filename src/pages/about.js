import {
  ArrowForward,
  FavoriteBorder,
  FamilyRestroom,
  Psychology,
  StarOutline,
} from '@mui/icons-material';
import {
  Box,
  Button,
  Card,
  CardContent,
  Container,
  Grid,
  Stack,
  Typography,
} from '@mui/material';
import { Link } from 'react-router-dom';
import emilyPhoto from '../images/IMG_5465.jpg';

const values = [
  {
    icon: <FamilyRestroom />,
    title: 'Families as partners',
    description:
      'We work closely with parents and carers, because lasting support grows from strong, trusting relationships.',
  },
  {
    icon: <Psychology />,
    title: 'Child-led and playful',
    description:
      'We follow each child’s interests and use play to make learning feel natural, joyful and meaningful.',
  },
  {
    icon: <FavoriteBorder />,
    title: 'Wellbeing comes first',
    description:
      'Emotional regulation and co-regulation are at the heart of our sessions, with support shaped around each child.',
  },
];

const About = () => (
  <Box sx={{ pb: { xs: 6, md: 10 } }}>
    <Box
      component="section"
      sx={{
        py: { xs: 7, md: 10 },
        bgcolor: 'rgba(100, 149, 237, 0.09)',
      }}
    >
      <Container maxWidth="lg">
        <Box sx={{ maxWidth: 790, mx: 'auto', textAlign: 'center' }}>
          <Typography
            component="p"
            sx={{
              color: 'primary.dark',
              fontSize: '0.85rem',
              fontWeight: 700,
              letterSpacing: '0.08em',
              textTransform: 'uppercase',
              mb: 1.5,
            }}
          >
            Seen Futures
          </Typography>
          <Typography variant="h1" component="h1" sx={{ mb: 2 }}>
            A place to feel seen
          </Typography>
          <Typography variant="h5" color="text.secondary" sx={{ fontWeight: 400 }}>
            Connection, confidence and calm—built through play and partnership.
          </Typography>
        </Box>
      </Container>
    </Box>

    <Container maxWidth="lg" sx={{ pt: { xs: 6, md: 9 } }}>
      <Grid container spacing={{ xs: 4, md: 8 }} alignItems="center">
        <Grid size={{ xs: 12, md: 7 }}>
          <Typography variant="h2" component="h2" sx={{ mb: 2 }}>
            Every child deserves to be celebrated
          </Typography>
          <Typography color="text.secondary" paragraph>
            At Seen Futures, we believe every child deserves to feel safe,
            understood and celebrated for who they are. We help autistic children
            and their families build connection, confidence and calm through play
            and partnership.
          </Typography>
          <Typography color="text.secondary">
            Based in Edinburgh and West Lothian, we support children, parents and
            schools with a neuroaffirming, child-led approach that puts emotional
            regulation at the centre of everything we do.
          </Typography>
        </Grid>
        <Grid size={{ xs: 12, md: 5 }}>
          <Box
            component="img"
            src={emilyPhoto}
            alt="Emily Sykes, founder of Seen Futures"
            sx={{
              display: 'block',
              width: '100%',
              maxWidth: 440,
              maxHeight: 520,
              mx: 'auto',
              objectFit: 'cover',
              objectPosition: 'center 40%',
              aspectRatio: '4 / 4.6',
              borderRadius: { xs: 5, md: 8 },
              boxShadow: '0 20px 52px rgba(38, 54, 74, 0.13)',
            }}
          />
        </Grid>
      </Grid>

      <Box
        component="section"
        aria-labelledby="meet-emily-heading"
        sx={{ mt: { xs: 8, md: 12 } }}
      >
        <Grid container spacing={4} alignItems="start">
          <Grid size={{ xs: 12, md: 4 }}>
            <Typography
              component="p"
              sx={{
                color: 'primary.dark',
                fontSize: '0.85rem',
                fontWeight: 700,
                letterSpacing: '0.08em',
                textTransform: 'uppercase',
                mb: 1,
              }}
            >
              The person behind Seen Futures
            </Typography>
            <Typography id="meet-emily-heading" variant="h2" component="h2">
              Meet Emily
            </Typography>
          </Grid>
          <Grid size={{ xs: 12, md: 8 }}>
            <Typography color="text.secondary" paragraph>
              Hi, I’m Emily Sykes, the founder of Seen Futures. With more than a
              decade of experience, I bring professional knowledge and hands-on
              practice to the families I support. I’ve spent my career working
              alongside autistic children and their families, and I know how
              important it is for children to feel truly seen.
            </Typography>
            <Typography color="text.secondary">
              I created Seen Futures to bring together what I believe matters most:
              child-led, play-based learning; emotional wellbeing; and a strong,
              supportive partnership with families.
            </Typography>
          </Grid>
        </Grid>
      </Box>

      <Box component="section" aria-labelledby="values-heading" sx={{ mt: { xs: 8, md: 12 } }}>
        <Box sx={{ maxWidth: 660, mx: 'auto', textAlign: 'center', mb: 4 }}>
          <Typography
            component="p"
            sx={{
              color: 'primary.dark',
              fontSize: '0.85rem',
              fontWeight: 700,
              letterSpacing: '0.08em',
              textTransform: 'uppercase',
              mb: 1,
            }}
          >
            What matters to us
          </Typography>
          <Typography id="values-heading" variant="h2" component="h2" sx={{ mb: 2 }}>
            Our values
          </Typography>
          <Typography color="text.secondary">
            Our values guide every session, every conversation and every relationship.
          </Typography>
        </Box>
        <Grid container spacing={2.5}>
          {values.map((value) => (
            <Grid size={{ xs: 12, md: 4 }} key={value.title}>
              <Card sx={{ height: '100%' }}>
                <CardContent sx={{ p: { xs: 3, md: 3.5 } }}>
                  <Box
                    aria-hidden="true"
                    sx={{
                      display: 'grid',
                      placeItems: 'center',
                      width: 48,
                      height: 48,
                      mb: 2.5,
                      color: 'primary.dark',
                      bgcolor: 'rgba(100, 149, 237, 0.12)',
                      borderRadius: 3,
                    }}
                  >
                    {value.icon}
                  </Box>
                  <Typography variant="h5" component="h3" sx={{ mb: 1 }}>
                    {value.title}
                  </Typography>
                  <Typography color="text.secondary">{value.description}</Typography>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Box>

      <Box
        sx={{
          mt: { xs: 8, md: 10 },
          py: { xs: 5, md: 6 },
          px: { xs: 3, md: 5 },
          borderRadius: 5,
          bgcolor: 'rgba(100, 149, 237, 0.09)',
          textAlign: 'center',
        }}
      >
        <StarOutline sx={{ color: 'primary.dark', mb: 1 }} />
        <Typography variant="h3" component="h2" sx={{ mb: 2 }}>
          A thoughtful, individual approach
        </Typography>
        <Typography color="text.secondary" sx={{ maxWidth: 650, mx: 'auto', mb: 3 }}>
          We believe learning should feel safe, joyful and meaningful. Find out more
          about the approach and the support we offer.
        </Typography>
        <Stack direction={{ xs: 'column', sm: 'row' }} spacing={1.5} justifyContent="center">
          <Button
            component={Link}
            to="/our-approach"
            variant="contained"
            endIcon={<ArrowForward />}
          >
            The approach
          </Button>
          <Button component={Link} to="/contact" variant="outlined">
            Get in touch
          </Button>
        </Stack>
      </Box>
    </Container>
  </Box>
);

export default About;
