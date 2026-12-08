import {
  ArrowForward,
  CheckCircle,
  FamilyRestroom,
  School,
  VideoCall,
} from '@mui/icons-material';
import {
  Avatar,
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

const services = [
  {
    icon: <FamilyRestroom />,
    title: 'Family sessions',
    subtitle: 'Our most popular model',
    description:
      'Flexible, child-led support for you and your child to create consistent, supportive environments.',
    features: [
      'Weekly, child-led play-based sessions in your home',
      'Initial and ongoing assessments and goal planning',
      'Individualised strategies tailored to your daily routine',
      'Skill acquisition through play',
      'Weekly targets, session notes and personalised resources',
    ],
    duration: '2 hours',
    frequency: 'Weekly',
    price: 'From £60 per hour',
  },
  {
    icon: <VideoCall />,
    title: 'Online consultations',
    subtitle: 'Convenient online sessions',
    description:
      'Parent meetings delivered virtually for flexibility and accessibility.',
    features: [
      'Parent coaching via video',
      'Individualised strategies tailored to you and your child',
      'Online resource sharing',
      'One-off training sessions available',
      'Flexible scheduling',
    ],
    duration: '30–60 minutes',
    frequency: '1–2 times per week',
    price: 'From £60 per hour',
  },
  {
    icon: <School />,
    title: 'Taster and holiday sessions',
    subtitle: 'Flexible extra support',
    description:
      'Taster sessions or additional support during school holidays, delivered in person or in the community.',
    features: [
      'Individualised support and resources',
      'Up to 2 goals selected with you',
      'Regular target tracking',
      'Practical strategies and flexible scheduling',
      'Session notes and strategy guidance',
    ],
    duration: 'Flexible',
    frequency: 'As required',
    price: 'From £70 per hour',
  },
  {
    icon: <School />,
    title: 'One-off training sessions',
    subtitle: 'Personalised knowledge sharing',
    description:
      'A personalised training session for parents and carers, delivered online or in your home.',
    features: [
      'Choose one goal to explore in depth or get an overview across a range of areas',
      'Parent- or carer-led questions and discussion',
      'Flexible scheduling',
      'Practical strategy discussion and guidance',
      'A comprehensive overview tailored to your needs',
    ],
    duration: 'Flexible',
    frequency: 'One-off',
    price: 'From £100 per hour',
  },
];

const processSteps = [
  {
    step: '01',
    title: 'Free consultation',
    description: 'We’ll discuss your needs and answer any questions.',
  },
  {
    step: '02',
    title: 'Assessment',
    description:
      'A comprehensive evaluation to understand your child’s strengths and support needs.',
  },
  {
    step: '03',
    title: 'Plan development',
    description: 'We’ll create an individualised plan with specific goals.',
  },
  {
    step: '04',
    title: 'Implementation',
    description: 'Begin services with regular progress monitoring and adjustments.',
  },
];

const Services = () => (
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
            Individualised support
          </Typography>
          <Typography variant="h1" component="h1" sx={{ mb: 2 }}>
            Services for children and families
          </Typography>
          <Typography variant="h5" color="text.secondary" sx={{ fontWeight: 400 }}>
            Flexible, child-led services designed to meet you where you are.
          </Typography>
        </Box>
      </Container>
    </Box>

    <Container maxWidth="lg" sx={{ pt: { xs: 6, md: 8 } }}>
      <Grid container spacing={2.5} alignItems="stretch">
        {services.map((service) => (
          <Grid size={{ xs: 12, sm: 6 }} key={service.title}>
            <Card sx={{ display: 'flex', height: '100%' }}>
              <CardContent
                sx={{
                  display: 'flex',
                  flex: 1,
                  flexDirection: 'column',
                  p: { xs: 3, md: 3.5 },
                }}
              >
                <Avatar
                  sx={{
                    width: 52,
                    height: 52,
                    mb: 2.5,
                    bgcolor: 'rgba(100, 149, 237, 0.14)',
                    color: 'primary.dark',
                  }}
                >
                  {service.icon}
                </Avatar>
                <Typography variant="h4" component="h2" sx={{ mb: 0.75 }}>
                  {service.title}
                </Typography>
                <Typography color="primary.dark" sx={{ fontWeight: 600, mb: 1.5 }}>
                  {service.subtitle}
                </Typography>
                {service.price && (
                  <Typography variant="h6" sx={{ fontWeight: 700, mb: 1.5 }}>
                    {service.price}
                  </Typography>
                )}
                <Typography color="text.secondary" sx={{ mb: 2.5 }}>
                  {service.description}
                </Typography>
                <Stack spacing={1.25} sx={{ mb: 3 }}>
                  {service.features.map((feature) => (
                    <Stack
                      key={feature}
                      direction="row"
                      spacing={1}
                      alignItems="flex-start"
                    >
                      <CheckCircle
                        aria-hidden="true"
                        sx={{ color: 'primary.dark', fontSize: 19, mt: 0.25 }}
                      />
                      <Typography variant="body2" color="text.secondary">
                        {feature}
                      </Typography>
                    </Stack>
                  ))}
                </Stack>
                <Box
                  sx={{
                    mt: 'auto',
                    pt: 2,
                    borderTop: '1px solid rgba(38, 54, 74, 0.1)',
                  }}
                >
                  <Typography variant="body2" color="text.secondary">
                    {service.duration} · {service.frequency}
                  </Typography>
                </Box>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>

      <Typography
        variant="body2"
        color="text.secondary"
        sx={{ mt: 3, textAlign: 'center', maxWidth: 820, mx: 'auto' }}
      >
        Session availability is subject to change and cannot be guaranteed. All prices
        shown are indicative and may be subject to change before or during the provision
        of services. Any applicable changes, travel fees or mileage charges will be
        discussed and confirmed in the service agreement.
      </Typography>

      <Box component="section" sx={{ mt: { xs: 8, md: 11 } }}>
        <Box sx={{ maxWidth: 680, mx: 'auto', textAlign: 'center', mb: 4 }}>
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
            Getting started
          </Typography>
          <Typography variant="h2" component="h2" sx={{ mb: 2 }}>
            A clear, supported first step
          </Typography>
          <Typography color="text.secondary">
            We’ll take time to understand your family and agree a way forward together.
          </Typography>
        </Box>
        <Grid container spacing={2}>
          {processSteps.map((step) => (
            <Grid size={{ xs: 12, sm: 6, md: 3 }} key={step.step}>
              <Card sx={{ height: '100%' }}>
                <CardContent sx={{ p: 3 }}>
                  <Typography
                    component="p"
                    sx={{
                      color: 'primary.dark',
                      fontSize: '0.875rem',
                      fontWeight: 700,
                      letterSpacing: '0.08em',
                      mb: 2,
                    }}
                  >
                    {step.step}
                  </Typography>
                  <Typography variant="h6" component="h3" sx={{ mb: 1 }}>
                    {step.title}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    {step.description}
                  </Typography>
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
        <Typography variant="h3" component="h2" sx={{ mb: 2 }}>
          Let’s talk about what could work for you
        </Typography>
        <Typography color="text.secondary" sx={{ maxWidth: 620, mx: 'auto', mb: 3 }}>
          Send us a message to discuss how we can support your child and family.
        </Typography>
        <Button
          component={Link}
          to="/contact"
          variant="contained"
          size="large"
          endIcon={<ArrowForward />}
        >
          Get in touch
        </Button>
      </Box>
    </Container>
  </Box>
);

export default Services;
