import {
  AppBar,
  Box,
  Button,
  Drawer,
  IconButton,
  List,
  ListItem,
  Toolbar,
  useMediaQuery,
  useTheme,
} from '@mui/material';
import { Close as CloseIcon, Menu as MenuIcon } from '@mui/icons-material';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import logo from '../images/logo5.png';

const navigation = [
  { label: 'About', path: '/about' },
  { label: 'The approach', path: '/our-approach' },
  { label: 'Services', path: '/services' },
  { label: 'How we can help', path: '/how-we-can-help' },
];

const Navbar = () => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('lg'));
  const [mobileOpen, setMobileOpen] = useState(false);

  const closeDrawer = () => setMobileOpen(false);

  const drawer = (
    <Box sx={{ height: '100%', display: 'flex', flexDirection: 'column', p: 2.5 }}>
      <Box
        sx={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          pb: 2,
          borderBottom: '1px solid rgba(38, 54, 74, 0.1)',
        }}
      >
        <Box component={Link} to="/" onClick={closeDrawer} aria-label="Seen Futures home">
          <Box
            component="img"
            src={logo}
            alt="Seen Futures"
            sx={{ width: 150, height: 58, objectFit: 'cover', objectPosition: 'center' }}
          />
        </Box>
        <IconButton aria-label="Close navigation menu" onClick={closeDrawer}>
          <CloseIcon />
        </IconButton>
      </Box>
      <List sx={{ py: 2 }}>
        {[...navigation, { label: 'FAQs', path: '/faq' }].map((item) => (
          <ListItem key={item.path} disablePadding>
            <Button
              component={Link}
              to={item.path}
              onClick={closeDrawer}
              fullWidth
              sx={{
                justifyContent: 'flex-start',
                py: 1.5,
                px: 2,
                color: 'text.primary',
                fontWeight: 600,
              }}
            >
              {item.label}
            </Button>
          </ListItem>
        ))}
      </List>
      <Button
        component={Link}
        to="/contact"
        onClick={closeDrawer}
        variant="contained"
        fullWidth
        sx={{ mt: 'auto' }}
      >
        Get in touch
      </Button>
    </Box>
  );

  return (
    <>
      <AppBar
        position="fixed"
        color="default"
        elevation={0}
        sx={{
          borderBottom: '1px solid rgba(38, 54, 74, 0.08)',
        }}
      >
        <Toolbar
          component="nav"
          aria-label="Main navigation"
          sx={{
            minHeight: { xs: 72, md: 82 },
            maxWidth: 1440,
            width: '100%',
            mx: 'auto',
            px: { xs: 2, sm: 3, lg: 5 },
            justifyContent: 'space-between',
          }}
        >
          <Box
            component={Link}
            to="/"
            aria-label="Seen Futures home"
            sx={{
              display: 'inline-flex',
              alignItems: 'center',
              borderRadius: 1,
              overflow: 'hidden',
              flexShrink: 0,
            }}
          >
            <Box
              component="img"
              src={logo}
              alt="Seen Futures"
              sx={{
                display: 'block',
                width: { xs: 144, md: 176 },
                height: { xs: 55, md: 66 },
                objectFit: 'cover',
                objectPosition: 'center',
              }}
            />
          </Box>

          {isMobile ? (
            <IconButton
              color="primary"
              aria-label="Open navigation menu"
              onClick={() => setMobileOpen(true)}
              edge="end"
            >
              <MenuIcon />
            </IconButton>
          ) : (
            <Box sx={{ display: 'flex', alignItems: 'center', gap: { lg: 0.25, xl: 0.75 } }}>
              {navigation.map((item) => (
                <Button
                  component={Link}
                  to={item.path}
                  key={item.path}
                  sx={{
                    px: { lg: 1, xl: 1.5 },
                    color: 'text.primary',
                    fontSize: '0.92rem',
                    '&:hover': {
                      color: 'primary.dark',
                      backgroundColor: 'rgba(100, 149, 237, 0.08)',
                    },
                  }}
                >
                  {item.label}
                </Button>
              ))}
              <Button component={Link} to="/contact" variant="contained" sx={{ ml: 1 }}>
                Get in touch
              </Button>
            </Box>
          )}
        </Toolbar>
      </AppBar>

      <Drawer
        anchor="right"
        open={mobileOpen}
        onClose={closeDrawer}
        ModalProps={{ keepMounted: true }}
        PaperProps={{ sx: { width: { xs: 'min(88vw, 360px)', sm: 360 }, p: 0 } }}
      >
        {drawer}
      </Drawer>
    </>
  );
};

export default Navbar;
