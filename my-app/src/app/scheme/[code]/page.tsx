// app/scheme/[code]/page.tsx (or wherever this lives)

"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import {
  Container,
  Typography,
  Card,
  CardContent,
  Grid,
  Divider,
  Box,
  Paper,
  Skeleton,
  useTheme,
  alpha,
  Chip,
  Fade,
} from "@mui/material";
import {
  TrendingUp,
  AccountBalance,
  Analytics,
  Calculate,
  ShowChart,
} from "@mui/icons-material";
import NavChart from "@/components/NavChart";
import ReturnsTable from "@/components/ReturnsTable";
import SIPCalculator from "@/components/SIPCalculator";

export default function SchemeDetailPage() {
  const { code } = useParams();
  const [scheme, setScheme] = useState<any | null>(null);
  const [loading, setLoading] = useState(true);
  const theme = useTheme();

  useEffect(() => {
    if (code) {
      setLoading(true);
      fetch(`/api/scheme/${code}`)
        .then((res) => res.json())
        .then((data) => {
          setScheme(data);
          setLoading(false);
        })
        .catch(() => setLoading(false));
    }
  }, [code]);

  if (loading) {
    return (
      <Box sx={{ 
        minHeight: '100vh',
        background: `linear-gradient(135deg, 
          ${alpha('#667eea', 0.02)} 0%, 
          ${alpha('#764ba2', 0.02)} 50%, 
          ${alpha('#f093fb', 0.02)} 100%)`,
        py: 4,
      }}>
        <Container maxWidth="xl">
          {/* Header Skeleton */}
          <Paper
            elevation={0}
            sx={{
              p: { xs: 4, md: 6 },
              borderRadius: 4,
              mb: 4,
              background: `linear-gradient(135deg, 
                ${alpha(theme.palette.background.paper, 0.95)} 0%, 
                ${alpha(theme.palette.background.default, 0.9)} 100%)`,
              backdropFilter: "blur(20px)",
              border: `1px solid ${alpha(theme.palette.divider, 0.1)}`,
            }}
          >
            <Skeleton
              variant="text"
              width="60%"
              height={60}
              sx={{ mx: "auto", borderRadius: 2, mb: 2 }}
            />
            <Skeleton
              variant="text"
              width="40%"
              height={30}
              sx={{ mx: "auto", borderRadius: 1 }}
            />
            <Box sx={{ display: 'flex', justifyContent: 'center', gap: 1, mt: 3 }}>
              <Skeleton variant="rounded" width={100} height={32} />
              <Skeleton variant="rounded" width={120} height={32} />
              <Skeleton variant="rounded" width={80} height={32} />
            </Box>
          </Paper>

          {/* Chart Skeleton */}
          <Paper
            elevation={0}
            sx={{
              p: 4,
              borderRadius: 4,
              mb: 4,
              background: alpha(theme.palette.background.paper, 0.8),
              backdropFilter: "blur(10px)",
            }}
          >
            <Skeleton variant="text" width={200} height={40} sx={{ mb: 3 }} />
            <Skeleton
              variant="rectangular"
              height={450}
              sx={{ borderRadius: 3 }}
            />
          </Paper>

          {/* Two-column skeleton */}
          <Grid container spacing={4}>
            <Grid item xs={12} lg={6}>
              <Paper
                elevation={0}
                sx={{
                  p: 4,
                  borderRadius: 4,
                  background: alpha(theme.palette.background.paper, 0.8),
                  backdropFilter: "blur(10px)",
                }}
              >
                <Skeleton variant="text" width={150} height={40} sx={{ mb: 3 }} />
                <Skeleton
                  variant="rectangular"
                  height={350}
                  sx={{ borderRadius: 2 }}
                />
              </Paper>
            </Grid>
            <Grid item xs={12} lg={6}>
              <Paper
                elevation={0}
                sx={{
                  p: 4,
                  borderRadius: 4,
                  background: alpha(theme.palette.background.paper, 0.8),
                  backdropFilter: "blur(10px)",
                }}
              >
                <Skeleton variant="text" width={180} height={40} sx={{ mb: 3 }} />
                <Skeleton
                  variant="rectangular"
                  height={350}
                  sx={{ borderRadius: 2 }}
                />
              </Paper>
            </Grid>
          </Grid>
        </Container>
      </Box>
    );
  }

  if (!scheme) {
    return (
      <Box sx={{ 
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: `linear-gradient(135deg, 
          ${alpha('#667eea', 0.02)} 0%, 
          ${alpha('#764ba2', 0.02)} 50%, 
          ${alpha('#f093fb', 0.02)} 100%)`,
      }}>
        <Paper
          elevation={0}
          sx={{
            p: 6,
            borderRadius: 4,
            textAlign: 'center',
            background: alpha(theme.palette.background.paper, 0.9),
            backdropFilter: "blur(20px)",
            border: `1px solid ${alpha(theme.palette.divider, 0.1)}`,
          }}
        >
          <Typography variant="h4" color="error" gutterBottom>
            Error Loading Scheme Data
          </Typography>
          <Typography variant="body1" color="text.secondary">
            Unable to fetch scheme information. Please try again later.
          </Typography>
        </Paper>
      </Box>
    );
  }

  const { meta, navHistory } = scheme;

  return (
    <Box sx={{ 
      minHeight: '100vh',
      background: `linear-gradient(135deg, 
        ${alpha('#667eea', 0.02)} 0%, 
        ${alpha('#764ba2', 0.02)} 50%, 
        ${alpha('#f093fb', 0.02)} 100%)`,
      py: { xs: 2, md: 4 },
    }}>
      <Container maxWidth="xl">
        {/* Enhanced Header Section */}
        <Fade in timeout={800}>
          <Paper
            elevation={0}
            sx={{
              p: { xs: 4, md: 6 },
              borderRadius: 4,
              mb: 4,
              background: `linear-gradient(135deg, 
                ${alpha(theme.palette.background.paper, 0.95)} 0%, 
                ${alpha(theme.palette.background.default, 0.9)} 100%)`,
              backdropFilter: "blur(20px)",
              border: `1px solid ${alpha(theme.palette.divider, 0.1)}`,
              boxShadow: `0 8px 32px ${alpha(theme.palette.common.black, 0.08)}`,
              position: 'relative',
              overflow: 'hidden',
              '&::before': {
                content: '""',
                position: 'absolute',
                top: 0,
                left: 0,
                right: 0,
                height: '3px',
                background: `linear-gradient(90deg, 
                  ${theme.palette.primary.main} 0%, 
                  ${theme.palette.secondary.main} 50%, 
                  ${theme.palette.primary.main} 100%)`,
              },
            }}
          >
            <Box sx={{ textAlign: 'center' }}>
              <Box sx={{ display: 'flex', justifyContent: 'center', mb: 2 }}>
                <AccountBalance sx={{ 
                  fontSize: 48, 
                  color: theme.palette.primary.main,
                  filter: 'drop-shadow(0 2px 4px rgba(0,0,0,0.1))',
                }} />
              </Box>
              
              <Typography
                variant="h1"
                sx={{
                  fontWeight: 800,
                  fontSize: { xs: "1.8rem", sm: "2.5rem", md: "3rem" },
                  background: `linear-gradient(135deg, 
                    ${theme.palette.primary.main} 0%, 
                    ${theme.palette.primary.dark} 50%, 
                    ${theme.palette.secondary.main} 100%)`,
                  backgroundClip: 'text',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  letterSpacing: '-0.02em',
                  lineHeight: 1.2,
                  mb: 2,
                }}
              >
                {meta.schemeName}
              </Typography>
              
              <Typography
                variant="h6"
                sx={{
                  color: 'text.secondary',
                  fontWeight: 500,
                  mb: 3,
                  fontSize: { xs: "1rem", sm: "1.2rem" },
                }}
              >
                {meta.fundHouse}
              </Typography>

              <Box sx={{ display: 'flex', justifyContent: 'center', gap: 1, flexWrap: 'wrap' }}>
                <Chip 
                  label={meta.category}
                  sx={{ 
                    backgroundColor: alpha(theme.palette.primary.main, 0.1),
                    color: theme.palette.primary.main,
                    fontWeight: 600,
                    fontSize: '0.9rem',
                    px: 1,
                  }} 
                />
                <Chip 
                  label={`Code: ${meta.schemeCode}`}
                  variant="outlined"
                  sx={{ 
                    borderColor: alpha(theme.palette.text.secondary, 0.3),
                    color: 'text.secondary',
                    fontWeight: 500,
                  }} 
                />
                <Chip 
                  label="Live Data"
                  sx={{ 
                    backgroundColor: alpha(theme.palette.success.main, 0.1),
                    color: theme.palette.success.main,
                    fontWeight: 600,
                  }} 
                />
              </Box>
            </Box>
          </Paper>
        </Fade>

        {/* Full-width NAV Chart */}
        <Fade in timeout={1200}>
          <Paper
            elevation={0}
            sx={{
              p: { xs: 3, md: 4 },
              borderRadius: 4,
              mb: 4,
              background: `linear-gradient(135deg, 
                ${alpha(theme.palette.background.paper, 0.9)} 0%, 
                ${alpha(theme.palette.background.default, 0.95)} 100%)`,
              backdropFilter: "blur(15px)",
              border: `1px solid ${alpha(theme.palette.divider, 0.08)}`,
              boxShadow: `0 4px 20px ${alpha(theme.palette.common.black, 0.06)}`,
              position: 'relative',
              overflow: 'hidden',
            }}
          >
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 3 }}>
              <ShowChart sx={{ 
                color: theme.palette.primary.main,
                fontSize: 28,
              }} />
              <Typography
                variant="h4"
                sx={{
                  fontWeight: 700,
                  color: theme.palette.text.primary,
                  fontSize: { xs: "1.5rem", sm: "2rem" },
                }}
              >
                NAV Performance
              </Typography>
              <Chip 
                label="1 Year"
                size="small"
                sx={{ 
                  backgroundColor: alpha(theme.palette.info.main, 0.1),
                  color: theme.palette.info.main,
                  fontWeight: 600,
                }} 
              />
            </Box>
            
            <Box 
              sx={{ 
                height: { xs: 350, sm: 450, md: 500 },
                position: 'relative',
                borderRadius: 3,
                overflow: 'hidden',
                background: alpha(theme.palette.background.default, 0.5),
                '&::before': {
                  content: '""',
                  position: 'absolute',
                  top: 0,
                  left: 0,
                  right: 0,
                  bottom: 0,
                  background: `radial-gradient(circle at center, 
                    transparent 0%, 
                    ${alpha(theme.palette.primary.main, 0.02)} 100%)`,
                  pointerEvents: 'none',
                },
              }}
            >
              <NavChart data={navHistory.slice(0, 365).reverse()} />
            </Box>
          </Paper>
        </Fade>

        {/* Side-by-side Returns Table and SIP Calculator */}
        <Grid container spacing={4}>
          {/* Returns Table */}
          <Grid item xs={12} lg={6}>
            <Fade in timeout={1600}>
              <Paper
                elevation={0}
                sx={{
                  height: '100%',
                  borderRadius: 4,
                  background: `linear-gradient(135deg, 
                    ${alpha(theme.palette.background.paper, 0.9)} 0%, 
                    ${alpha(theme.palette.background.default, 0.95)} 100%)`,
                  backdropFilter: "blur(15px)",
                  border: `1px solid ${alpha(theme.palette.divider, 0.08)}`,
                  boxShadow: `0 4px 20px ${alpha(theme.palette.common.black, 0.06)}`,
                  transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
                  position: 'relative',
                  overflow: 'hidden',
                  '&:hover': {
                    transform: 'translateY(-4px)',
                    boxShadow: `0 8px 32px ${alpha(theme.palette.common.black, 0.12)}`,
                  },
                  '&::before': {
                    content: '""',
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    right: 0,
                    height: '2px',
                    background: `linear-gradient(90deg, 
                      ${theme.palette.success.main} 0%, 
                      ${theme.palette.primary.main} 100%)`,
                  },
                }}
              >
                <CardContent sx={{ p: { xs: 3, md: 4 }, height: '100%' }}>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 3 }}>
                    <Analytics sx={{ 
                      color: theme.palette.success.main,
                      fontSize: 28,
                    }} />
                    <Typography
                      variant="h5"
                      sx={{
                        fontWeight: 700,
                        color: theme.palette.text.primary,
                        fontSize: { xs: "1.3rem", sm: "1.5rem" },
                      }}
                    >
                      Returns Analysis
                    </Typography>
                  </Box>
                  
                  <Box sx={{ 
                    background: alpha(theme.palette.background.default, 0.3),
                    borderRadius: 3,
                    p: 2,
                  }}>
                    <ReturnsTable code={meta.schemeCode} />
                  </Box>
                </CardContent>
              </Paper>
            </Fade>
          </Grid>

          {/* SIP Calculator */}
          <Grid item xs={12} lg={6}>
            <Fade in timeout={1800}>
              <Paper
                elevation={0}
                sx={{
                  height: '100%',
                  borderRadius: 4,
                  background: `linear-gradient(135deg, 
                    ${alpha(theme.palette.background.paper, 0.9)} 0%, 
                    ${alpha(theme.palette.background.default, 0.95)} 100%)`,
                  backdropFilter: "blur(15px)",
                  border: `1px solid ${alpha(theme.palette.divider, 0.08)}`,
                  boxShadow: `0 4px 20px ${alpha(theme.palette.common.black, 0.06)}`,
                  transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
                  position: 'relative',
                  overflow: 'hidden',
                  '&:hover': {
                    transform: 'translateY(-4px)',
                    boxShadow: `0 8px 32px ${alpha(theme.palette.common.black, 0.12)}`,
                  },
                  '&::before': {
                    content: '""',
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    right: 0,
                    height: '2px',
                    background: `linear-gradient(90deg, 
                      ${theme.palette.primary.main} 0%, 
                      ${theme.palette.secondary.main} 100%)`,
                  },
                }}
              >
                <CardContent sx={{ p: { xs: 3, md: 4 }, height: '100%' }}>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 3 }}>
                    <Calculate sx={{ 
                      color: theme.palette.primary.main,
                      fontSize: 28,
                    }} />
                    <Typography
                      variant="h5"
                      sx={{
                        fontWeight: 700,
                        color: theme.palette.text.primary,
                        fontSize: { xs: "1.3rem", sm: "1.5rem" },
                      }}
                    >
                      SIP Calculator
                    </Typography>
                  </Box>
                  
                  <Box sx={{ 
                    background: alpha(theme.palette.background.default, 0.3),
                    borderRadius: 3,
                    p: 2,
                  }}>
                    <SIPCalculator code={meta.schemeCode} />
                  </Box>
                </CardContent>
              </Paper>
            </Fade>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
}