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
import {
  ChatBubbleOutline,
  FavoriteBorder,
  Groups,
  HomeOutlined,
  LightbulbOutlined,
  PsychologyOutlined,
  VisibilityOutlined,
} from '@mui/icons-material';
import { Link } from 'react-router-dom';
import logo from '../images/logo5.png';

const focusAreas = [
  { title: 'Communication', icon: <ChatBubbleOutline /> },
  { title: 'Emotional regulation', icon: <FavoriteBorder /> },
  { title: 'Independent living', icon: <HomeOutlined /> },
  { title: 'Social skills and play', icon: <Groups /> },
  { title: 'Behaviour', icon: <PsychologyOutlined /> },
  { title: 'Joint attention', icon: <VisibilityOutlined /> },
  { title: 'Cognition', icon: <LightbulbOutlined /> },
];

const supportOptions = [
  'Personalised behavioural and communication support',
  'Skill acquisition through tailored, evidence-based strategies',
  'Comprehensive initial assessment and ongoing reviews',
  'Parent coaching and home environment optimisation',
];

const HowWeCanHelp = () => (
  <Box sx={{ pb: { xs: 6, md: 10 } }}>
    <Box
      sx={{
        position: 'relative',
        overflow: 'hidden',
        py: { xs: 7, md: 10 },
        background:
          'linear-gradient(135deg, rgba(100, 149, 237, 0.12) 0%, rgba(191, 215, 255, 0.22) 55%, rgba(255, 107, 157, 0.08) 100%)',
      }}
    >
      <Container maxWidth="lg">
        <Box sx={{ maxWidth: 800, mx: 'auto', textAlign: 'center' }}>
          <Typography
            component="p"
            sx={{ color: 'primary.dark', fontWeight: 700, mb: 2, letterSpacing: '0.04em' }}
          >
            Unlocking potential, one future at a time
          </Typography>
          <Typography variant="h2" component="h1" sx={{ fontWeight: 700, mb: 3 }}>
            How can we help?
          </Typography>
          <Typography variant="h6" color="text.secondary" sx={{ fontWeight: 400 }}>
            Seen Futures offers individualised, play-based behavioural therapy sessions
            for autistic children and their families.
          </Typography>
        </Box>
      </Container>
    </Box>

    <Container maxWidth="lg" sx={{ pt: { xs: 6, md: 8 } }}>
      <Box sx={{ maxWidth: 820, mx: 'auto', textAlign: 'center', mb: { xs: 4, md: 6 } }}>
        <Typography variant="h3" component="h2" sx={{ fontWeight: 700, mb: 2 }}>
          Support built around your child
        </Typography>
        <Typography color="text.secondary">
          We adapt evidence-based strategies to suit each family, building skills in the
          areas that matter to you and your child.
        </Typography>
      </Box>

      <Box
        sx={{
          display: 'grid',
          gridTemplateColumns: {
            xs: '1fr',
            sm: 'repeat(2, minmax(0, 1fr))',
            md: 'repeat(6, minmax(0, 1fr))',
          },
          gap: 2,
          mb: { xs: 8, md: 10 },
        }}
      >
        {focusAreas.map((area, index) => (
          <Card
            key={area.title}
            sx={{
              height: '100%',
              border: '1px solid rgba(100, 149, 237, 0.14)',
              boxShadow: '0 6px 24px rgba(45, 55, 72, 0.05)',
              gridColumn: {
                md:
                  index === 0 || index === 5
                    ? '2 / span 2'
                    : index === 1 || index === 6
                      ? '4 / span 2'
                      : 'span 2',
              },
              gridRow: { md: index < 2 ? 1 : index < 5 ? 2 : 3 },
            }}
          >
            <CardContent sx={{ display: 'flex', alignItems: 'center', gap: 2, p: 2.5 }}>
              <Box
                aria-hidden="true"
                sx={{
                  display: 'grid',
                  placeItems: 'center',
                  flex: '0 0 44px',
                  width: 44,
                  height: 44,
                  borderRadius: '50%',
                  bgcolor: 'rgba(100, 149, 237, 0.12)',
                  color: 'primary.dark',
                }}
              >
                {area.icon}
              </Box>
              <Typography variant="h6" component="h3" sx={{ fontSize: '1rem' }}>
                {area.title}
              </Typography>
            </CardContent>
          </Card>
        ))}
      </Box>

      <Grid container spacing={{ xs: 4, md: 8 }} alignItems="center">
        <Grid size={{ xs: 12, md: 5 }}>
          <Typography
            component="p"
            sx={{ color: 'primary.main', fontWeight: 700, mb: 1 }}
          >
            Individualised support
          </Typography>
          <Typography variant="h3" component="h2" sx={{ fontWeight: 700, mb: 2 }}>
            A plan that fits your family
          </Typography>
          <Typography color="text.secondary">
            Emily, the face behind Seen Futures, draws on her professional training
            and more than 10 years of experience to create individualised support
            plans. Together, we can support each child to unlock their full potential.
          </Typography>
        </Grid>
        <Grid size={{ xs: 12, md: 7 }}>
          <Stack spacing={2}>
            {supportOptions.map((option, index) => (
              <Card
                key={option}
                sx={{
                  border: '1px solid rgba(100, 149, 237, 0.14)',
                  boxShadow: '0 6px 24px rgba(45, 55, 72, 0.05)',
                }}
              >
                <CardContent sx={{ display: 'flex', alignItems: 'center', gap: 2, p: 2.5 }}>
                  <Box
                    aria-hidden="true"
                    sx={{
                      display: 'grid',
                      placeItems: 'center',
                      flex: '0 0 36px',
                      width: 36,
                      height: 36,
                      borderRadius: '50%',
                      bgcolor: 'rgba(100, 149, 237, 0.12)',
                      color: 'primary.dark',
                      fontWeight: 700,
                    }}
                  >
                    {index + 1}
                  </Box>
                  <Typography color="text.primary">{option}</Typography>
                </CardContent>
              </Card>
            ))}
          </Stack>
        </Grid>
      </Grid>

      <Box
        sx={{
          mt: { xs: 8, md: 10 },
          p: { xs: 4, md: 6 },
          borderRadius: 4,
          textAlign: 'center',
          bgcolor: 'rgba(100, 149, 237, 0.08)',
        }}
      >
        <Typography variant="h4" component="h2" sx={{ fontWeight: 700, mb: 2 }}>
          Flexible, child-led support
        </Typography>
        <Typography color="text.secondary" sx={{ maxWidth: 650, mx: 'auto', mb: 3 }}>
          Designed to meet you where you are. Get in touch to talk about what support
          could look like for your family.
        </Typography>
        <Button component={Link} to="/contact" variant="contained" size="large">
          Get in touch
        </Button>
      </Box>
    </Container>
  </Box>
);

export default HowWeCanHelp;
