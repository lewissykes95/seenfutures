import {
  ArrowForward,
  AutoAwesome,
  FamilyRestroom,
  FavoriteBorder,
  Paid,
  Psychology,
  Schedule,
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
import logo from '../images/logo5.png';
import heroImage from '../images/home-hero.jpg';

const pathways = [
  {
    icon: <FamilyRestroom />,
    title: 'About Seen Futures',
    description:
      'Get to know the people and values behind our compassionate, family-centred support.',
    link: '/about',
    linkText: 'Meet Seen Futures',
  },
  {
    icon: <Psychology />,
    title: 'The approach',
    description:
      'Explore the child-led, play-based approach and how we work alongside families.',
    link: '/our-approach',
    linkText: 'Explore the approach',
  },
  {
    icon: <AutoAwesome />,
    title: 'How we can help',
    description:
      'Find out about individualised support for communication, play and emotional wellbeing.',
    link: '/how-we-can-help',
    linkText: 'See how we can help',
  },
  {
    icon: <Paid />,
    title: 'Services & pricing',
    description:
      'Explore family sessions, online consultations and flexible support, with clear indicative pricing.',
    link: '/services',
    linkText: 'View services & pricing',
  },
  {
    icon: <Schedule />,
    title: 'Frequently asked questions',
    description:
      'Learn what to expect, how sessions work and how to take the first step.',
    link: '/faq',
    linkText: 'Read the FAQs',
  },
];

const Home = () => (
  <Box sx={{ overflow: 'hidden' }}>
    <Box
      component="section"
      aria-labelledby="home-heading"
      sx={{
        pt: { xs: 10, md: 12 },
        pb: { xs: 6, md: 10 },
        background:
          'radial-gradient(ellipse at 82% 22%, rgba(167, 199, 255, 0.34), transparent 38%), radial-gradient(ellipse at 12% 90%, rgba(255, 179, 206, 0.16), transparent 34%), linear-gradient(135deg, #FFFFFF 0%, #F7F9FF 100%)',
      }}
    >
      <Container maxWidth="lg">
        <Grid container spacing={{ xs: 4, md: 7 }} alignItems="center">
          <Grid size={{ xs: 12, md: 6 }}>
            <Stack
              spacing={{ xs: 2, sm: 2.5 }}
              sx={{
                maxWidth: 680,
                mx: { xs: 'auto', md: 0 },
                textAlign: { xs: 'center', md: 'left' },
                alignItems: { xs: 'center', md: 'flex-start' },
              }}
            >
              <Box
                sx={{
                  width: '100%',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: { xs: 'center', md: 'flex-start' },
                  gap: 0.5,
                }}
              >
                <Box
                  id="home-heading"
                  component="h1"
                  sx={{
                    width: '100%',
                    maxWidth: { xs: 360, sm: 460, md: 500 },
                    aspectRatio: '4 / 1',
                    m: 0,
                    overflow: 'hidden',
                    transform: { xs: 'none', md: 'translateX(-16px)' },
                  }}
                >
                  <Box
                    component="img"
                    src={logo}
                    alt="Seen Futures"
                    sx={{ display: 'block', width: '100%', height: '100%', objectFit: 'cover' }}
                  />
                </Box>
                <Typography
                  component="p"
                  sx={{
                    color: 'primary.dark',
                    fontSize: { xs: '0.72rem', sm: '0.9rem' },
                    fontWeight: 700,
                    letterSpacing: { xs: '0.035em', sm: '0.08em' },
                    textTransform: 'uppercase',
                    m: 0,
                    textAlign: { xs: 'center', md: 'left' },
                  }}
                >
                  Unlocking potential, one future at a time
                </Typography>
              </Box>
              <Typography
                variant="h5"
                component="p"
                color="text.secondary"
                sx={{
                  fontWeight: 400,
                  maxWidth: 620,
                  fontSize: { xs: '1.1rem', md: '1.25rem' },
                }}
              >
                Are you a parent or carer looking to support your child to live a
                happy, independent life? Seen Futures is here to help, with support
                that starts from who your child is.
              </Typography>
              <Typography color="text.secondary" sx={{ maxWidth: 620 }}>
                We offer play-based behavioural therapy to autistic children and
                their families. We currently support children under 12 across
                Edinburgh, West Lothian and beyond. No diagnosis is required.
              </Typography>
              <Stack
                direction={{ xs: 'column', sm: 'row' }}
                spacing={1.5}
                sx={{ pt: 1, width: { xs: '100%', sm: 'auto' }, alignItems: { xs: 'stretch', sm: 'center' } }}
              >
                <Button component={Link} to="/contact" variant="contained" size="large">
                  Get in touch
                </Button>
                <Button
                  component={Link}
                  to="/how-we-can-help"
                  variant="outlined"
                  size="large"
                  sx={{ borderColor: 'rgba(37, 90, 155, 0.35)', color: 'primary.dark' }}
                >
                  How we can help
                </Button>
              </Stack>
            </Stack>
          </Grid>
          <Grid size={{ xs: 12, md: 6 }}>
            <Box
              sx={{
                position: 'relative',
                maxWidth: { xs: 380, md: 600 },
                mx: 'auto',
                '&::before': {
                  content: '""',
                  position: 'absolute',
                  inset: { xs: '6% -4% -4% 6%', md: '7% -5% -5% 7%' },
                  borderRadius: { xs: '32px', md: '40px' },
                  background:
                    'linear-gradient(145deg, rgba(167, 199, 255, 0.88), rgba(255, 179, 206, 0.82))',
                  transform: 'rotate(2deg)',
                },
              }}
            >
              <Box
                component="img"
                src={heroImage}
                alt="A parent and child enjoying a shared activity"
                sx={{
                  position: 'relative',
                  display: 'block',
                  width: '100%',
                  aspectRatio: '4 / 3',
                  objectFit: 'cover',
                  objectPosition: 'center',
                  borderRadius: { xs: '28px', md: '36px' },
                  boxShadow: '0 24px 60px rgba(38, 54, 74, 0.16)',
                }}
              />
            </Box>
          </Grid>
        </Grid>
      </Container>
    </Box>

    <Box
      component="section"
      aria-label="What families can expect"
      sx={{
        py: { xs: 2, md: 2.5 },
        background: 'linear-gradient(90deg, rgba(255, 179, 206, 0.2), rgba(167, 199, 255, 0.22))',
      }}
    >
      <Container maxWidth="lg">
        <Grid container spacing={2} justifyContent="center">
          {[
            'No diagnosis needed',
            'Support for children under 12',
            'Emotional wellbeing comes first',
          ].map((item) => (
            <Grid size={{ xs: 12, sm: 4 }} key={item}>
              <Stack
                direction="row"
                spacing={1}
                justifyContent="center"
                alignItems="center"
                sx={{
                  minHeight: 52,
                  px: 2,
                  borderRadius: 999,
                  bgcolor: 'rgba(255, 255, 255, 0.72)',
                  border: '1px solid rgba(100, 149, 237, 0.12)',
                }}
              >
                <FavoriteBorder sx={{ color: 'primary.dark', fontSize: 19, flexShrink: 0 }} />
                <Typography variant="body2" sx={{ fontWeight: 600, textAlign: 'center' }}>
                  {item}
                </Typography>
              </Stack>
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>

    <Box
      component="section"
      sx={{
        py: { xs: 7, md: 11 },
        background: 'linear-gradient(180deg, #FAFBFF 0%, #F3F6FF 100%)',
      }}
    >
      <Container maxWidth="lg">
      <Box sx={{ maxWidth: 700, mx: 'auto', textAlign: 'center', mb: { xs: 4, md: 6 } }}>
        <Typography
          component="p"
          sx={{
            mb: 1.5,
            color: 'primary.dark',
            fontSize: '0.85rem',
            fontWeight: 700,
            letterSpacing: '0.08em',
            textTransform: 'uppercase',
          }}
        >
          A good place to begin
        </Typography>
        <Typography variant="h2" component="h2" sx={{ mb: 2 }}>
          Find the support that feels right
        </Typography>
        <Typography color="text.secondary">
          Every child and family is different. Explore our services, approach and
          practical information at your own pace.
        </Typography>
      </Box>

      <Grid container spacing={2.5}>
        {pathways.map((pathway, index) => (
          <Grid
            size={{ xs: 12, sm: 6 }}
            key={pathway.title}
            sx={index === pathways.length - 1 ? { mx: { sm: 'auto' } } : undefined}
          >
            <Card
              sx={{
                height: '100%',
                borderColor: 'rgba(100, 149, 237, 0.16)',
                transition: 'transform 180ms ease, box-shadow 180ms ease',
                '&:hover': {
                  transform: 'translateY(-4px)',
                  boxShadow: '0 16px 36px rgba(38, 54, 74, 0.12)',
                },
              }}
            >
              <CardContent
                sx={{
                  p: { xs: 3, md: 3.5 },
                  display: 'flex',
                  flexDirection: 'column',
                  height: '100%',
                }}
              >
                <Box
                  sx={{
                    display: 'grid',
                    placeItems: 'center',
                    width: 52,
                    height: 52,
                    mb: 2.5,
                    color: 'primary.dark',
                    bgcolor: 'rgba(100, 149, 237, 0.14)',
                    borderRadius: 4,
                  }}
                  aria-hidden="true"
                >
                  {pathway.icon}
                </Box>
                <Typography variant="h5" component="h3" sx={{ mb: 1 }}>
                  {pathway.title}
                </Typography>
                <Typography color="text.secondary" sx={{ mb: 2 }}>
                  {pathway.description}
                </Typography>
                <Button
                  component={Link}
                  to={pathway.link}
                  endIcon={<ArrowForward />}
                  sx={{ px: 0, mt: 'auto', alignSelf: 'flex-start', color: 'primary.dark' }}
                >
                  {pathway.linkText}
                </Button>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
      </Container>
    </Box>

    <Box
      component="section"
      sx={{
        mx: { xs: 2, sm: 3, md: 5 },
        mb: { xs: 8, md: 12 },
        py: { xs: 6, md: 8 },
        px: 2,
        borderRadius: { xs: 4, md: 6 },
        textAlign: 'center',
        background:
          'radial-gradient(circle at 8% 15%, rgba(255, 179, 206, 0.34), transparent 32%), linear-gradient(135deg, rgba(100, 149, 237, 0.16), rgba(167, 199, 255, 0.24))',
      }}
    >
      <Container maxWidth="md">
        <Typography variant="h2" component="h2" sx={{ mb: 2 }}>
          Let’s take the first step together
        </Typography>
        <Typography color="text.secondary" sx={{ maxWidth: 620, mx: 'auto', mb: 3 }}>
          Get in touch for a friendly conversation about your child and the support
          your family is looking for.
        </Typography>
        <Button component={Link} to="/contact" variant="contained" size="large">
          Contact Seen Futures
        </Button>
      </Container>
    </Box>
  </Box>
);

export default Home;
