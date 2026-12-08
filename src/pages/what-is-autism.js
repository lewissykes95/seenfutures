import React from "react";
import { Container, Box, Typography, Grid, Card } from "@mui/material";

const WhatIsAutism = () => (
  <Container
    maxWidth="lg"
    sx={{ py: { xs: 4, md: 8 }, px: { xs: 2, sm: 3, md: 4 } }}
  >
    <Box sx={{ textAlign: "center", mb: 8 }}>
      <Typography
        component="p"
        sx={{
          mb: 1.5,
          color: "primary.dark",
          fontSize: "0.85rem",
          fontWeight: 700,
          letterSpacing: "0.08em",
          textTransform: "uppercase",
        }}
      >
        Information and understanding
      </Typography>
      <Typography
        variant="h1"
        component="h1"
        gutterBottom
        sx={{
          mb: 3,
        }}
      >
        What is Autism?
      </Typography>
      <Typography
        variant="h5"
        color="text.secondary"
        sx={{ maxWidth: "600px", mx: "auto", mb: 4 }}
      >
        Learn about autism spectrum disorder, its characteristics, and how
        support can make a difference.
      </Typography>
    </Box>
    <Grid container spacing={4} justifyContent="center">
      <Grid size={{ xs: 12, md: 8 }}>
        <Card
          sx={{
            p: 4,
            textAlign: "center",
            border:
              "1px solid rgba(107, 115, 255, 0.1)",
            background:
              "linear-gradient(135deg, rgba(107, 115, 255, 0.03) 0%, rgba(255, 107, 157, 0.03) 100%)",
          }}
        >
          <Typography variant="body1" color="text.secondary">
            Autism spectrum disorder (ASD) is a developmental condition that
            affects how people communicate, interact, and experience the world.
            Every individual with autism is unique, with their own strengths and
            challenges. Early support and understanding can help children and
            families thrive.
          </Typography>
        </Card>
      </Grid>
    </Grid>
  </Container>
);

export default WhatIsAutism;
