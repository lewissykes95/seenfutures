import { useEffect, useState } from 'react';
import {
  ChatBubbleOutline,
  Close,
  ContactSupport,
} from '@mui/icons-material';
import {
  Avatar,
  Box,
  ButtonBase,
  Dialog,
  DialogContent,
  DialogTitle,
  Fab,
  IconButton,
  Tooltip,
  Typography,
} from '@mui/material';
import { useLocation } from 'react-router-dom';
import ContactForm from './ContactForm';

function FloatingContact() {
  const [open, setOpen] = useState(false);
  const [showWelcome, setShowWelcome] = useState(true);
  const { pathname } = useLocation();

  useEffect(() => {
    if (!showWelcome || open || pathname === '/contact') return undefined;

    const timeoutId = window.setTimeout(() => setShowWelcome(false), 20000);
    return () => window.clearTimeout(timeoutId);
  }, [open, pathname, showWelcome]);

  if (pathname === '/contact') return null;

  return (
    <>
      <Tooltip title="Quick contact form">
        <Fab
          color="primary"
          aria-label="Open quick contact form"
          onClick={() => {
            setShowWelcome(false);
            setOpen(true);
          }}
          sx={{
            position: 'fixed',
            display: { xs: 'none', sm: 'inline-flex' },
            right: { xs: 16, sm: 24 },
            bottom: { xs: 16, sm: 24 },
            zIndex: (theme) => theme.zIndex.speedDial,
            width: 60,
            height: 60,
            boxShadow: '0 8px 24px rgba(37, 90, 155, 0.32)',
            '&:hover': {
              boxShadow: '0 10px 28px rgba(37, 90, 155, 0.38)',
            },
          }}
        >
          <ChatBubbleOutline />
        </Fab>
      </Tooltip>

      {showWelcome && !open && (
        <Box
          role="status"
          sx={{
            position: 'fixed',
            display: { xs: 'none', sm: 'flex' },
            alignItems: 'center',
            gap: 1.25,
            right: { sm: 24, md: 24 },
            bottom: { sm: 96, md: 100 },
            zIndex: (theme) => theme.zIndex.speedDial,
            width: 280,
            bgcolor: 'background.paper',
            border: '1px solid rgba(50, 80, 120, 0.1)',
            borderRadius: '20px',
            boxShadow: '0 8px 28px rgba(39, 61, 88, 0.14)',
            overflow: 'visible',
            transformOrigin: 'bottom right',
            animation: 'contact-welcome-pulse 5s ease-in-out infinite',
            '@keyframes contact-welcome-pulse': {
              '0%, 88%, 100%': { transform: 'scale(1) rotate(0deg)' },
              '91%': { transform: 'scale(1.025) rotate(-0.4deg)' },
              '94%': { transform: 'scale(1.025) rotate(0.4deg)' },
              '97%': { transform: 'scale(1.01) rotate(-0.2deg)' },
            },
            '@media (prefers-reduced-motion: reduce)': {
              animation: 'none',
            },
            '&::after': {
              content: '""',
              position: 'absolute',
              right: 24,
              bottom: -8,
              width: 14,
              height: 14,
              bgcolor: 'background.paper',
              borderRight: '1px solid rgba(50, 80, 120, 0.1)',
              borderBottom: '1px solid rgba(50, 80, 120, 0.1)',
              transform: 'rotate(45deg)',
            },
          }}
        >
          <ButtonBase
            onClick={() => {
              setShowWelcome(false);
              setOpen(true);
            }}
            aria-label="Welcome to Seen Futures. Open the contact form."
            sx={{
              display: 'flex',
              width: '100%',
              justifyContent: 'flex-start',
              gap: 1.25,
              p: 1.5,
              pr: 5,
              borderRadius: 'inherit',
              textAlign: 'left',
              '&:hover .contact-prompt': { color: 'primary.dark' },
              '&:focus-visible': {
                outline: '3px solid rgba(37, 90, 155, 0.4)',
                outlineOffset: -3,
              },
            }}
          >
            <Avatar
              aria-hidden="true"
              sx={{ width: 40, height: 40, bgcolor: 'rgba(100, 149, 237, 0.14)', fontSize: 22 }}
            >
              👋
            </Avatar>
            <Box>
              <Typography variant="body2" sx={{ fontWeight: 700, lineHeight: 1.35 }}>
                Welcome to Seen Futures!
              </Typography>
              <Typography
                className="contact-prompt"
                variant="caption"
                sx={{ display: 'block', mt: 0.4, color: 'text.secondary', lineHeight: 1.4 }}
              >
                Need more info? Send us a message
              </Typography>
            </Box>
          </ButtonBase>
          <IconButton
            aria-label="Dismiss welcome message"
            size="small"
            onClick={() => setShowWelcome(false)}
            sx={{ position: 'absolute', top: 5, right: 5 }}
          >
            <Close fontSize="small" />
          </IconButton>
        </Box>
      )}

      <Dialog
        open={open}
        onClose={() => setOpen(false)}
        fullWidth
        maxWidth="sm"
        aria-labelledby="quick-contact-title"
        PaperProps={{
          sx: {
            borderRadius: '20px',
            m: { xs: 1.5, sm: 3 },
          },
        }}
      >
        <DialogTitle
          id="quick-contact-title"
          sx={{
            display: 'flex',
            alignItems: 'flex-start',
            gap: 1.5,
            px: { xs: 2.5, sm: 5 },
            pt: { xs: 2, sm: 3.5 },
            pb: { xs: 1, sm: 2 },
          }}
        >
          <Avatar
            aria-hidden="true"
            sx={{
              width: 40,
              height: 40,
              mt: 0.25,
              bgcolor: 'rgba(100, 149, 237, 0.14)',
              color: 'primary.dark',
            }}
          >
            <ContactSupport fontSize="small" />
          </Avatar>
          <span>
            <Typography component="span" variant="h5" sx={{ display: 'block', fontWeight: 700 }}>
              Send us a message
            </Typography>
            <Typography component="span" variant="body2" color="text.secondary">
              Share a few details and we’ll be in touch.
            </Typography>
          </span>
          <IconButton
            aria-label="Close contact form"
            onClick={() => setOpen(false)}
            sx={{ ml: 'auto', mt: -0.75 }}
          >
            <Close />
          </IconButton>
        </DialogTitle>
        <DialogContent
          sx={{
            px: { xs: 2.5, sm: 5 },
            pt: { xs: '8px !important', sm: '12px !important' },
            pb: { xs: 3, sm: 4 },
          }}
        >
          <ContactForm compact />
        </DialogContent>
      </Dialog>
    </>
  );
}

export default FloatingContact;
