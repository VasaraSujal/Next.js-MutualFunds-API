"use client";

import { useEffect, useState, useCallback } from "react";
import {
  Container,
  Typography,
  Grid,
  TextField,
  Pagination,
  Paper,
  Box,
  InputAdornment,
  IconButton,
  useTheme,
  alpha,
  Chip,
  Fade,
  Skeleton,
} from "@mui/material";
import { 
  Search as SearchIcon, 
  Close as CloseIcon, 
  TrendingUp,
  ShowChart,
  AccountBalance
} from "@mui/icons-material";
import FundCard from "@/components/FundCard";
import { Scheme } from "@/types/scheme";

export default function FundsPage() {
  const [funds, setFunds] = useState<Scheme[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const theme = useTheme();

  const limit = 50;

  const fetchFunds = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch(`/api/mf?page=${page}&limit=${limit}`);
      const data = await res.json();
      setFunds(data.funds || []);
      setTotalPages(Math.ceil((data.total || 0) / limit));
    } catch (error) {
      console.error("Error fetching funds:", error);
      setFunds([]);
      setTotalPages(1);
    } finally {
      setLoading(false);
    }
  }, [page]);

  useEffect(() => {
    fetchFunds();
  }, [fetchFunds]);

  const filteredFunds = funds.filter((fund) =>
    fund.schemeName.toLowerCase().includes(search.toLowerCase())
  );

  const handlePageChange = (_: React.ChangeEvent<unknown>, value: number) => {
    setPage(value);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleClearSearch = () => {
    setSearch("");
    setPage(1);
  };

  // Enhanced Skeleton Loader
  const FundCardSkeleton = () => (
    <Paper
      elevation={0}
      sx={{
        height: 280,
        borderRadius: 4,
        p: 3,
        background: `linear-gradient(135deg, 
          ${alpha(theme.palette.background.paper, 0.9)} 0%, 
          ${alpha(theme.palette.background.default, 0.95)} 100%)`,
        backdropFilter: "blur(12px)",
        border: `1px solid ${alpha(theme.palette.divider, 0.08)}`,
        position: 'relative',
        overflow: 'hidden',
        '&::before': {
          content: '""',
          position: 'absolute',
          top: 0,
          left: '-100%',
          width: '100%',
          height: '100%',
          background: `linear-gradient(90deg, 
            transparent 0%, 
            ${alpha(theme.palette.primary.main, 0.1)} 50%, 
            transparent 100%)`,
          animation: 'shimmer 1.5s infinite',
        },
        '@keyframes shimmer': {
          '0%': { left: '-100%' },
          '100%': { left: '100%' },
        },
      }}
    >
      <Box sx={{ display: "flex", alignItems: "center", gap: 2, mb: 3 }}>
        <Skeleton variant="circular" width={56} height={56} />
        <Box sx={{ flex: 1 }}>
          <Skeleton variant="text" width="80%" height={24} />
          <Skeleton variant="text" width="60%" height={20} />
        </Box>
      </Box>
      <Box sx={{ mb: 3 }}>
        <Skeleton variant="rectangular" width="100%" height={8} sx={{ borderRadius: 1 }} />
      </Box>
      <Box sx={{ display: "flex", justifyContent: "space-between", mb: 2 }}>
        <Skeleton variant="text" width="40%" height={20} />
        <Skeleton variant="text" width="30%" height={20} />
      </Box>
      <Skeleton variant="rectangular" width="100%" height={40} sx={{ borderRadius: 2 }} />
    </Paper>
  );

  return (
    <Box sx={{ 
      minHeight: '100vh',
      background: `linear-gradient(135deg, 
        ${alpha('#667eea', 0.03)} 0%, 
        ${alpha('#764ba2', 0.03)} 50%, 
        ${alpha('#f093fb', 0.03)} 100%)`,
    }}>
      {/* Enhanced Hero Section */}
      <Box
        sx={{
          py: { xs: 8, md: 12 },
          textAlign: "center",
          background: `linear-gradient(135deg, 
            #667eea 0%, 
            #764ba2 50%, 
            #f093fb 100%)`,
          color: "white",
          position: "relative",
          overflow: "hidden",
          '&::before': {
            content: '""',
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            background: `radial-gradient(circle at 20% 50%, 
              ${alpha('#ffffff', 0.1)} 0%, 
              transparent 50%), 
              radial-gradient(circle at 80% 20%, 
              ${alpha('#ffffff', 0.08)} 0%, 
              transparent 50%)`,
          },
        }}
      >
        {/* Floating Elements */}
        <Box
          sx={{
            position: "absolute",
            top: "10%",
            left: "10%",
            width: 100,
            height: 100,
            borderRadius: "50%",
            background: alpha('#ffffff', 0.1),
            animation: 'float 6s ease-in-out infinite',
            '@keyframes float': {
              '0%, 100%': { transform: 'translateY(0px)' },
              '50%': { transform: 'translateY(-20px)' },
            },
          }}
        />
        <Box
          sx={{
            position: "absolute",
            top: "20%",
            right: "15%",
            width: 60,
            height: 60,
            borderRadius: "50%",
            background: alpha('#ffffff', 0.08),
            animation: 'float 4s ease-in-out infinite reverse',
          }}
        />
        <Box
          sx={{
            position: "absolute",
            bottom: "15%",
            left: "20%",
            width: 80,
            height: 80,
            borderRadius: "50%",
            background: alpha('#ffffff', 0.06),
            animation: 'float 5s ease-in-out infinite',
          }}
        />

        <Container maxWidth="lg" sx={{ position: 'relative', zIndex: 1 }}>
          <Fade in timeout={1000}>
            <Box>
              <Box sx={{ display: 'flex', justifyContent: 'center', gap: 1, mb: 3 }}>
                <TrendingUp sx={{ fontSize: 40 }} />
                <ShowChart sx={{ fontSize: 40 }} />
                <AccountBalance sx={{ fontSize: 40 }} />
              </Box>
              
              <Typography
                variant="h1"
                fontWeight={900}
                sx={{
                  mb: 3,
                  fontSize: { xs: "2.5rem", sm: "3.5rem", md: "4.5rem" },
                  background: 'linear-gradient(45deg, #ffffff 30%, #f8f9ff 90%)',
                  backgroundClip: 'text',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  textShadow: "0 4px 20px rgba(0,0,0,0.3)",
                  letterSpacing: '-0.02em',
                }}
              >
                Fund Explorer
              </Typography>
              
              <Typography
                variant="h5"
                sx={{
                  opacity: 0.95,
                  fontWeight: 300,
                  lineHeight: 1.6,
                  maxWidth: 600,
                  mx: 'auto',
                  mb: 4,
                }}
              >
                Discover, analyze, and compare thousands of mutual funds with intelligent insights
              </Typography>

              <Box sx={{ display: 'flex', justifyContent: 'center', gap: 2, flexWrap: 'wrap' }}>
                <Chip 
                  label="5000+ Funds" 
                  sx={{ 
                    backgroundColor: alpha('#ffffff', 0.2),
                    color: 'white',
                    fontWeight: 600,
                    backdropFilter: 'blur(10px)',
                  }} 
                />
                <Chip 
                  label="Real-time Data" 
                  sx={{ 
                    backgroundColor: alpha('#ffffff', 0.2),
                    color: 'white',
                    fontWeight: 600,
                    backdropFilter: 'blur(10px)',
                  }} 
                />
                <Chip 
                  label="Smart Analytics" 
                  sx={{ 
                    backgroundColor: alpha('#ffffff', 0.2),
                    color: 'white',
                    fontWeight: 600,
                    backdropFilter: 'blur(10px)',
                  }} 
                />
              </Box>
            </Box>
          </Fade>
        </Container>
      </Box>

      <Container maxWidth="xl" sx={{ py: { xs: 4, md: 8 } }}>
        {/* Enhanced Search Bar */}
        <Fade in timeout={1200}>
          <Paper
            elevation={0}
            sx={{
              p: 2,
              mb: 6,
              borderRadius: 4,
              display: "flex",
              justifyContent: "center",
              background: `linear-gradient(135deg, 
                ${alpha(theme.palette.background.paper, 0.95)} 0%, 
                ${alpha(theme.palette.background.default, 0.9)} 100%)`,
              backdropFilter: "blur(20px)",
              border: `1px solid ${alpha(theme.palette.divider, 0.1)}`,
              boxShadow: `0 8px 32px ${alpha(theme.palette.common.black, 0.08)}`,
              position: 'relative',
              '&::before': {
                content: '""',
                position: 'absolute',
                top: 0,
                left: 0,
                right: 0,
                height: '1px',
                background: `linear-gradient(90deg, 
                  transparent 0%, 
                  ${theme.palette.primary.main} 50%, 
                  transparent 100%)`,
              },
            }}
          >
            <TextField
              placeholder="Search funds (e.g., 'Axis Bluechip', 'SBI Large Cap')..."
              variant="outlined"
              fullWidth
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              sx={{ maxWidth: 800 }}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <SearchIcon sx={{ 
                      color: theme.palette.primary.main,
                      fontSize: 24,
                    }} />
                  </InputAdornment>
                ),
                endAdornment: search && (
                  <InputAdornment position="end">
                    <IconButton 
                      size="small" 
                      onClick={handleClearSearch}
                      sx={{
                        backgroundColor: alpha(theme.palette.error.main, 0.1),
                        '&:hover': {
                          backgroundColor: alpha(theme.palette.error.main, 0.2),
                        },
                      }}
                    >
                      <CloseIcon fontSize="small" sx={{ color: theme.palette.error.main }} />
                    </IconButton>
                  </InputAdornment>
                ),
                sx: {
                  py: 1.5,
                  px: 2,
                  borderRadius: 3,
                  backgroundColor: alpha(theme.palette.background.default, 0.5),
                  fontSize: '1.1rem',
                  "& fieldset": {
                    border: `1px solid ${alpha(theme.palette.divider, 0.2)}`,
                  },
                  "&:hover fieldset": {
                    borderColor: alpha(theme.palette.primary.main, 0.5),
                  },
                  "&.Mui-focused fieldset": {
                    borderColor: theme.palette.primary.main,
                    borderWidth: 2,
                  },
                },
              }}
            />
          </Paper>
        </Fade>

        {/* Results Count */}
        {!loading && (
          <Fade in timeout={1400}>
            <Box sx={{ mb: 4, textAlign: 'center' }}>
              <Typography 
                variant="h6" 
                sx={{ 
                  color: 'text.secondary',
                  fontWeight: 500,
                }}
              >
                {search ? (
                  <>Found <strong>{filteredFunds.length}</strong> funds matching "{search}"</>
                ) : (
                  <>Showing <strong>{funds.length}</strong> mutual funds</>
                )}
              </Typography>
            </Box>
          </Fade>
        )}

        {/* Content */}
        {loading ? (
          <Grid container spacing={{ xs: 2, md: 3 }}>
            {Array.from({ length: 12 }).map((_, i) => (
              <Grid item xs={12} sm={6} md={4} lg={3} key={i}>
                <FundCardSkeleton />
              </Grid>
            ))}
          </Grid>
        ) : filteredFunds.length === 0 ? (
          <Fade in timeout={1600}>
            <Paper
              elevation={0}
              sx={{
                p: { xs: 6, md: 8 },
                textAlign: "center",
                borderRadius: 4,
                background: `linear-gradient(135deg, 
                  ${alpha(theme.palette.background.paper, 0.9)} 0%, 
                  ${alpha(theme.palette.grey[50], 0.5)} 100%)`,
                border: `2px dashed ${alpha(theme.palette.divider, 0.3)}`,
                position: 'relative',
                overflow: 'hidden',
                '&::before': {
                  content: '""',
                  position: 'absolute',
                  top: '-50%',
                  left: '-50%',
                  width: '200%',
                  height: '200%',
                  background: `radial-gradient(circle, 
                    ${alpha(theme.palette.primary.main, 0.03)} 0%, 
                    transparent 70%)`,
                  animation: 'pulse 4s ease-in-out infinite',
                },
                '@keyframes pulse': {
                  '0%, 100%': { transform: 'scale(1)', opacity: 0.5 },
                  '50%': { transform: 'scale(1.1)', opacity: 0.8 },
                },
              }}
            >
              <SearchIcon sx={{ 
                fontSize: 80, 
                color: alpha(theme.palette.text.secondary, 0.3),
                mb: 2,
              }} />
              <Typography 
                variant="h4" 
                fontWeight={700}
                gutterBottom
                sx={{ 
                  background: `linear-gradient(45deg, 
                    ${theme.palette.text.primary} 30%, 
                    ${theme.palette.primary.main} 90%)`,
                  backgroundClip: 'text',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                }}
              >
                {search ? "No matching funds found" : "No funds available"}
              </Typography>
              <Typography 
                variant="h6" 
                color="text.secondary" 
                maxWidth={500} 
                mx="auto"
                sx={{ lineHeight: 1.6 }}
              >
                {search
                  ? "Try adjusting your search terms or explore different fund categories."
                  : "We're updating our fund database. Please check back in a few moments."}
              </Typography>
            </Paper>
          </Fade>
        ) : (
          <>
            <Fade in timeout={1600}>
              <Grid container spacing={{ xs: 2, md: 3 }}>
                {filteredFunds.map((fund, index) => (
                  <Grid
                    item
                    xs={12}
                    sm={6}
                    md={4}
                    lg={3}
                    key={fund.schemeCode}
                  >
                    <Box
                      sx={{
                        animation: `fadeInUp 0.6s ease-out ${index * 0.1}s both`,
                        '@keyframes fadeInUp': {
                          '0%': {
                            opacity: 0,
                            transform: 'translateY(30px)',
                          },
                          '100%': {
                            opacity: 1,
                            transform: 'translateY(0)',
                          },
                        },
                      }}
                    >
                      <FundCard fund={fund} />
                    </Box>
                  </Grid>
                ))}
              </Grid>
            </Fade>

            {/* Enhanced Pagination */}
            <Fade in timeout={2000}>
              <Box sx={{ 
                display: "flex", 
                justifyContent: "center", 
                mt: 8, 
                mb: 4 
              }}>
                <Paper
                  elevation={0}
                  sx={{
                    p: 2,
                    borderRadius: 3,
                    background: alpha(theme.palette.background.paper, 0.8),
                    backdropFilter: 'blur(10px)',
                    border: `1px solid ${alpha(theme.palette.divider, 0.1)}`,
                  }}
                >
                  <Pagination
                    count={totalPages}
                    page={page}
                    onChange={handlePageChange}
                    color="primary"
                    size="large"
                    siblingCount={1}
                    boundaryCount={1}
                    sx={{
                      "& .MuiPaginationItem-root": {
                        borderRadius: 2,
                        fontWeight: 600,
                        margin: "0 4px",
                        minWidth: 44,
                        height: 44,
                        fontSize: '1rem',
                        transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                        '&:hover': {
                          transform: 'translateY(-2px)',
                          boxShadow: `0 4px 12px ${alpha(theme.palette.primary.main, 0.3)}`,
                        },
                      },
                      "& .MuiPaginationItem-ellipsis": {
                        color: "text.secondary",
                        fontSize: '1.2rem',
                      },
                      "& .Mui-selected": {
                        background: `linear-gradient(135deg, 
                          ${theme.palette.primary.main} 0%, 
                          ${theme.palette.primary.dark} 100%)`,
                        color: 'white',
                        '&:hover': {
                          background: `linear-gradient(135deg, 
                            ${theme.palette.primary.dark} 0%, 
                            ${theme.palette.primary.main} 100%)`,
                        },
                      },
                    }}
                  />
                </Paper>
              </Box>
            </Fade>
          </>
        )}
      </Container>
    </Box>
  );
}