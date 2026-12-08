import {
  AutoAwesome,
  ChildCare,
  FavoriteBorder,
  Groups,
  LightbulbOutlined,
  PsychologyOutlined,
  TrendingUp,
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

const principles = [
  {
    title: 'Families as partners',
    description:
      'We work closely with parents and carers so support can continue beyond session times. You know your child best; your expertise helps us find what works for your whole family.',
    icon: <Groups />,
  },
  {
    title: 'Child-led learning',
    description:
      'We follow each child’s interests and create safe, supportive opportunities to learn through play. Emotional wellbeing comes first, helping children feel ready to connect and learn.',
    icon: <ChildCare />,
  },
  {
    title: 'Strengths and needs',
    description:
      'No two children are the same. We build on each child’s strengths, interests and support needs, adapting the approach as they grow.',
    icon: <FavoriteBorder />,
  },
  {
    title: 'Communication in many forms',
    description:
      'We celebrate neurodiversity and respect each child’s communication. We support different communication styles, including gestalt language processing and self-generated communication.',
    icon: <PsychologyOutlined />,
  },
  {
    title: 'Learning in everyday life',
    description:
      'Play and familiar routines create meaningful chances to practise communication, social connection and thinking skills in real-life settings.',
    icon: <LightbulbOutlined />,
  },
  {
    title: 'Progress, one step at a time',
    description:
      'We notice and celebrate successes, monitor progress and adjust strategies to keep support relevant for each child and family.',
    icon: <TrendingUp />,
  },
];

const approaches = [
  {
    name: 'SCERTS',
    description:
      'A framework supporting communication, emotional regulation and social relationships.',
  },
  {
    name: 'Zones of Regulation',
    description:
      'Practical support to help children recognise, understand and manage their emotions.',
  },
  {
    name: 'Natural Language Acquisition',
    description:
      'An approach that helps us understand and support children who learn language in chunks.',
  },
  {
    name: 'Early Start Denver Model (ESDM)',
    description:
      'A play-based approach to developing communication, social and cognitive skills through everyday interaction.',
  },
  {
    name: 'Behavioural strategies',
    description:
      'Evidence-informed strategies, including positive reinforcement, to build useful skills and support independence.',
  },
];

const OurApproach = () => (
  <Box sx={{ pb: { xs: 6, md: 10 } }}>
    <Box
      sx={{
        py: { xs: 7, md: 10 },
        background:
          'linear-gradient(135deg, rgba(100, 149, 237, 0.12) 0%, rgba(191, 215, 255, 0.22) 55%, rgba(255, 107, 157, 0.08) 100%)',
      }}
    >
      <Container maxWidth="lg">
        <Box sx={{ maxWidth: 820, mx: 'auto', textAlign: 'center' }}>
          <Typography
            component="p"
            sx={{ color: 'primary.dark', fontWeight: 700, mb: 2, letterSpacing: '0.04em' }}
          >
            Seen Futures · Unlocking potential, one future at a time
          </Typography>
          <Typography variant="h2" component="h1" sx={{ fontWeight: 700, mb: 3 }}>
            The Approach
          </Typography>
          <Typography variant="h6" color="text.secondary" sx={{ fontWeight: 400 }}>
            Rooted in compassion, play-based practice and collaboration with families,
            the approach celebrates every milestone and honours each child’s strengths
            and needs.
          </Typography>
        </Box>
      </Container>
    </Box>

    <Container maxWidth="lg" sx={{ pt: { xs: 6, md: 8 } }}>
      <Box sx={{ maxWidth: 760, mx: 'auto', textAlign: 'center', mb: { xs: 4, md: 6 } }}>
        <Typography variant="h3" component="h2" sx={{ fontWeight: 700, mb: 2 }}>
          Support that starts with understanding
        </Typography>
        <Typography color="text.secondary">
          We create individualised plans together with families, empowering parents
          and carers and building support around what matters to each child.
        </Typography>
      </Box>

      <Grid container spacing={3} sx={{ mb: { xs: 8, md: 10 } }}>
        {principles.map((principle) => (
          <Grid size={{ xs: 12, sm: 6, md: 4 }} key={principle.title}>
            <Card
              sx={{
                height: '100%',
                border: '1px solid rgba(100, 149, 237, 0.14)',
                boxShadow: '0 6px 24px rgba(45, 55, 72, 0.05)',
              }}
            >
              <CardContent sx={{ p: 3 }}>
                <Box
                  aria-hidden="true"
                  sx={{
                    display: 'grid',
                    placeItems: 'center',
                    width: 48,
                    height: 48,
                    mb: 2,
                    borderRadius: '50%',
                    bgcolor: 'rgba(100, 149, 237, 0.12)',
                    color: 'primary.dark',
                  }}
                >
                  {principle.icon}
                </Box>
                <Typography variant="h6" component="h3" sx={{ mb: 1 }}>
                  {principle.title}
                </Typography>
                <Typography color="text.secondary">{principle.description}</Typography>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>

      <Box sx={{ maxWidth: 780, mx: 'auto', textAlign: 'center', mb: { xs: 4, md: 6 } }}>
        <AutoAwesome color="primary" sx={{ fontSize: 36, mb: 1 }} />
        <Typography variant="h3" component="h2" sx={{ fontWeight: 700, mb: 2 }}>
          Thoughtful, evidence-informed practice
        </Typography>
        <Typography color="text.secondary">
          We draw on a range of approaches and adapt strategies to each child and
          family. These are tools to support meaningful goals—not a one-size-fits-all
          programme.
        </Typography>
      </Box>

      <Grid container spacing={2}>
        {approaches.map((approach) => (
          <Grid size={{ xs: 12, sm: 6, md: 4 }} key={approach.name}>
            <Card
              sx={{
                height: '100%',
                border: '1px solid rgba(100, 149, 237, 0.14)',
                boxShadow: '0 6px 24px rgba(45, 55, 72, 0.05)',
              }}
            >
              <CardContent sx={{ p: 3 }}>
                <Typography variant="h6" component="h3" sx={{ mb: 1 }}>
                  {approach.name}
                </Typography>
                <Typography color="text.secondary">{approach.description}</Typography>
              </CardContent>
            </Card>
          </Grid>
        ))}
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
          Working together for your child
        </Typography>
        <Typography color="text.secondary" sx={{ maxWidth: 650, mx: 'auto', mb: 3 }}>
          Open communication helps families and professionals work towards shared
          goals, with support that can be adapted along the way.
        </Typography>
        <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2} justifyContent="center">
          <Button component={Link} to="/contact" variant="contained" size="large">
            Get in touch
          </Button>
          <Button component={Link} to="/how-we-can-help" variant="outlined" size="large">
            How we can help
          </Button>
        </Stack>
      </Box>
    </Container>
  </Box>
);

export default OurApproach;
