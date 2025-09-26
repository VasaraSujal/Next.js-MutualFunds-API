"use client";

import { useState } from "react";
import { 
  TextField, 
  Button, 
  Typography, 
  Stack, 
  Box,
  Grid,
  Paper,
  useTheme,
  alpha,
  Chip,
  CircularProgress,
  Fade,
  Divider
} from "@mui/material";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Area,
  AreaChart,
} from "recharts";
import {
  TrendingUp,
  Calculate,
  AccountBalance,
  ShowChart,
  Timeline,
} from "@mui/icons-material";
import { formatCurrency, formatPercent } from "@/lib/utils";

interface SIPResult {
  totalInvested: number;
  currentValue: number;
  absoluteReturn: number;
  annualizedReturn: number;
  monthlyData?: Array<{
    date: string;
    investment: number;
    value: number;
    gains: number;
  }>;
}

export default function SIPCalculator({ code }: { code: string }) {
  const theme = useTheme();
  const [amount, setAmount] = useState(5000);
  const [from, setFrom] = useState("2020-01-01");
  const [to, setTo] = useState("2023-12-31");
  const [result, setResult] = useState<SIPResult | null>(null);
  const [loading, setLoading] = useState(false);

  const handleCalculate = async () => {
    setLoading(true);
    try {
      const res = await fetch(`/api/scheme/${code}/sip`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ amount, frequency: "monthly", from, to }),
      });
      const data = await res.json();
      setResult(data);
    } catch (error) {
      console.error("Error calculating SIP:", error);
    }
    setLoading(false);
  };

  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      const data = payload[0].payload;
      return (
        <Paper
          sx={{
            p: 2,
            background: alpha(theme.palette.background.paper, 0.95),
            backdropFilter: 'blur(10px)',
            border: `1px solid ${alpha(theme.palette.divider, 0.2)}`,
            borderRadius: 2,
            boxShadow: `0 4px 20px ${alpha(theme.palette.common.black, 0.1)}`,
          }}
        >
          <Typography variant="subtitle2" color="text.secondary" gutterBottom>
            {new Date(data.date).toLocaleDateString('en-IN', { 
              month: 'short', 
              year: 'numeric' 
            })}
          </Typography>
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 0.5 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
              <Box
                sx={{
                  width: 12,
                  height: 12,
                  borderRadius: '50%',
                  backgroundColor: theme.palette.primary.main,
                }}
              />
              <Typography variant="body2">
                Investment: {formatCurrency(data.investment)}
              </Typography>
            </Box>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
              <Box
                sx={{
                  width: 12,
                  height: 12,
                  borderRadius: '50%',
                  backgroundColor: theme.palette.success.main,
                }}
              />
              <Typography variant="body2">
                Value: {formatCurrency(data.value)}
              </Typography>
            </Box>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
              <Box
                sx={{
                  width: 12,
                  height: 12,
                  borderRadius: '50%',
                  backgroundColor: theme.palette.warning.main,
                }}
              />
              <Typography variant="body2">
                Gains: {formatCurrency(data.gains)}
              </Typography>
            </Box>
          </Box>
        </Paper>
      );
    }
    return null;
  };

  return (
    <Box>
      {/* Input Form */}
      <Paper
        elevation={0}
        sx={{
          p: 3,
          mb: 3,
          borderRadius: 3,
          background: alpha(theme.palette.background.paper, 0.6),
          backdropFilter: 'blur(10px)',
          border: `1px solid ${alpha(theme.palette.divider, 0.1)}`,
        }}
      >
        <Stack spacing={3}>
          <TextField
            label="Monthly SIP Amount"
            type="number"
            value={amount}
            onChange={(e) => setAmount(parseInt(e.target.value))}
            InputProps={{
              startAdornment: <Typography sx={{ mr: 1 }}>₹</Typography>,
            }}
            sx={{
              '& .MuiOutlinedInput-root': {
                borderRadius: 2,
                backgroundColor: alpha(theme.palette.background.paper, 0.5),
              },
            }}
          />
          
          <Grid container spacing={2}>
            <Grid item xs={12} sm={6}>
              <TextField 
                label="From Date" 
                type="date" 
                value={from} 
                onChange={(e) => setFrom(e.target.value)}
                InputLabelProps={{ shrink: true }}
                fullWidth
                sx={{
                  '& .MuiOutlinedInput-root': {
                    borderRadius: 2,
                    backgroundColor: alpha(theme.palette.background.paper, 0.5),
                  },
                }}
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField 
                label="To Date" 
                type="date" 
                value={to} 
                onChange={(e) => setTo(e.target.value)}
                InputLabelProps={{ shrink: true }}
                fullWidth
                sx={{
                  '& .MuiOutlinedInput-root': {
                    borderRadius: 2,
                    backgroundColor: alpha(theme.palette.background.paper, 0.5),
                  },
                }}
              />
            </Grid>
          </Grid>

          <Button 
            variant="contained" 
            onClick={handleCalculate}
            disabled={loading}
            startIcon={loading ? <CircularProgress size={20} /> : <Calculate />}
            sx={{
              borderRadius: 2,
              py: 1.5,
              background: `linear-gradient(135deg, ${theme.palette.primary.main}, ${theme.palette.secondary.main})`,
              boxShadow: `0 4px 15px ${alpha(theme.palette.primary.main, 0.3)}`,
              '&:hover': {
                boxShadow: `0 6px 20px ${alpha(theme.palette.primary.main, 0.4)}`,
              },
            }}
          >
            {loading ? "Calculating..." : "Calculate Returns"}
          </Button>
        </Stack>
      </Paper>

      {/* Results Section */}
      {result && (
        <Fade in timeout={800}>
          <Box>
            {/* Summary Cards */}
            <Grid container spacing={3} sx={{ mb: 4 }}>
              <Grid item xs={12} sm={6} md={3}>
                <Paper
                  elevation={0}
                  sx={{
                    p: 3,
                    textAlign: 'center',
                    borderRadius: 3,
                    background: `linear-gradient(135deg, 
                      ${alpha(theme.palette.primary.main, 0.08)} 0%, 
                      ${alpha(theme.palette.primary.main, 0.12)} 100%)`,
                    border: `2px solid ${alpha(theme.palette.primary.main, 0.15)}`,
                    transition: 'all 0.3s ease',
                    '&:hover': {
                      transform: 'translateY(-4px)',
                      boxShadow: `0 8px 25px ${alpha(theme.palette.primary.main, 0.2)}`,
                    },
                  }}
                >
                  <AccountBalance sx={{ 
                    fontSize: 32, 
                    color: theme.palette.primary.main, 
                    mb: 1 
                  }} />
                  <Typography variant="caption" color="text.secondary" sx={{ fontWeight: 600 }}>
                    Total Invested
                  </Typography>
                  <Typography 
                    variant="h6" 
                    color="primary" 
                    sx={{ fontWeight: 700, fontSize: { xs: '1rem', sm: '1.25rem' } }}
                  >
                    {formatCurrency(result.totalInvested)}
                  </Typography>
                </Paper>
              </Grid>

              <Grid item xs={12} sm={6} md={3}>
                <Paper
                  elevation={0}
                  sx={{
                    p: 3,
                    textAlign: 'center',
                    borderRadius: 3,
                    background: `linear-gradient(135deg, 
                      ${alpha(theme.palette.success.main, 0.08)} 0%, 
                      ${alpha(theme.palette.success.main, 0.12)} 100%)`,
                    border: `2px solid ${alpha(theme.palette.success.main, 0.15)}`,
                    transition: 'all 0.3s ease',
                    '&:hover': {
                      transform: 'translateY(-4px)',
                      boxShadow: `0 8px 25px ${alpha(theme.palette.success.main, 0.2)}`,
                    },
                  }}
                >
                  <TrendingUp sx={{ 
                    fontSize: 32, 
                    color: theme.palette.success.main, 
                    mb: 1 
                  }} />
                  <Typography variant="caption" color="text.secondary" sx={{ fontWeight: 600 }}>
                    Current Value
                  </Typography>
                  <Typography 
                    variant="h6" 
                    color="success.main" 
                    sx={{ fontWeight: 700, fontSize: { xs: '1rem', sm: '1.25rem' } }}
                  >
                    {formatCurrency(result.currentValue)}
                  </Typography>
                </Paper>
              </Grid>

              <Grid item xs={12} sm={6} md={3}>
                <Paper
                  elevation={0}
                  sx={{
                    p: 3,
                    textAlign: 'center',
                    borderRadius: 3,
                    background: `linear-gradient(135deg, 
                      ${alpha(theme.palette.warning.main, 0.08)} 0%, 
                      ${alpha(theme.palette.warning.main, 0.12)} 100%)`,
                    border: `2px solid ${alpha(theme.palette.warning.main, 0.15)}`,
                    transition: 'all 0.3s ease',
                    '&:hover': {
                      transform: 'translateY(-4px)',
                      boxShadow: `0 8px 25px ${alpha(theme.palette.warning.main, 0.2)}`,
                    },
                  }}
                >
                  <ShowChart sx={{ 
                    fontSize: 32, 
                    color: theme.palette.warning.main, 
                    mb: 1 
                  }} />
                  <Typography variant="caption" color="text.secondary" sx={{ fontWeight: 600 }}>
                    Absolute Return
                  </Typography>
                  <Typography 
                    variant="h6" 
                    color="warning.main" 
                    sx={{ fontWeight: 700, fontSize: { xs: '1rem', sm: '1.25rem' } }}
                  >
                    {formatPercent(result.absoluteReturn)}
                  </Typography>
                </Paper>
              </Grid>

              <Grid item xs={12} sm={6} md={3}>
                <Paper
                  elevation={0}
                  sx={{
                    p: 3,
                    textAlign: 'center',
                    borderRadius: 3,
                    background: `linear-gradient(135deg, 
                      ${alpha(theme.palette.info.main, 0.08)} 0%, 
                      ${alpha(theme.palette.info.main, 0.12)} 100%)`,
                    border: `2px solid ${alpha(theme.palette.info.main, 0.15)}`,
                    transition: 'all 0.3s ease',
                    '&:hover': {
                      transform: 'translateY(-4px)',
                      boxShadow: `0 8px 25px ${alpha(theme.palette.info.main, 0.2)}`,
                    },
                  }}
                >
                  <Timeline sx={{ 
                    fontSize: 32, 
                    color: theme.palette.info.main, 
                    mb: 1 
                  }} />
                  <Typography variant="caption" color="text.secondary" sx={{ fontWeight: 600 }}>
                    Annualized Return
                  </Typography>
                  <Typography 
                    variant="h6" 
                    color="info.main" 
                    sx={{ fontWeight: 700, fontSize: { xs: '1rem', sm: '1.25rem' } }}
                  >
                    {formatPercent(result.annualizedReturn)}
                  </Typography>
                </Paper>
              </Grid>
            </Grid>

            {/* Chart Section - Show if monthlyData exists */}
            {result.monthlyData && (
              <Paper
                elevation={0}
                sx={{
                  p: 4,
                  borderRadius: 4,
                  background: `linear-gradient(135deg, 
                    ${alpha(theme.palette.background.paper, 0.9)} 0%, 
                    ${alpha(theme.palette.background.default, 0.95)} 100%)`,
                  backdropFilter: 'blur(15px)',
                  border: `1px solid ${alpha(theme.palette.divider, 0.1)}`,
                  boxShadow: `0 8px 32px ${alpha(theme.palette.common.black, 0.08)}`,
                  position: 'relative',
                  overflow: 'hidden',
                  mb: 3,
                  '&::before': {
                    content: '""',
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    right: 0,
                    height: '3px',
                    background: `linear-gradient(90deg, 
                      ${theme.palette.success.main} 0%, 
                      ${theme.palette.primary.main} 50%, 
                      ${theme.palette.secondary.main} 100%)`,
                  },
                }}
              >
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 4 }}>
                  <Box
                    sx={{
                      p: 2,
                      borderRadius: 3,
                      background: `linear-gradient(135deg, ${theme.palette.success.main}, ${theme.palette.primary.main})`,
                      boxShadow: `0 4px 12px ${alpha(theme.palette.success.main, 0.3)}`,
                    }}
                  >
                    <TrendingUp sx={{ color: 'white', fontSize: 24 }} />
                  </Box>
                  <Box>
                    <Typography
                      variant="h5"
                      sx={{
                        fontWeight: 700,
                        color: theme.palette.text.primary,
                        fontSize: { xs: "1.3rem", sm: "1.5rem" },
                      }}
                    >
                      SIP Performance Chart
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      Investment growth from {new Date(from).toLocaleDateString()} to {new Date(to).toLocaleDateString()}
                    </Typography>
                  </Box>
                </Box>

                <Box sx={{ height: { xs: 300, sm: 400 }, width: '100%' }}>
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart
                      data={result.monthlyData}
                      margin={{ top: 10, right: 30, left: 20, bottom: 5 }}
                    >
                      <defs>
                        <linearGradient id="investmentGradient" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor={theme.palette.primary.main} stopOpacity={0.3} />
                          <stop offset="95%" stopColor={theme.palette.primary.main} stopOpacity={0.05} />
                        </linearGradient>
                        <linearGradient id="valueGradient" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor={theme.palette.success.main} stopOpacity={0.4} />
                          <stop offset="95%" stopColor={theme.palette.success.main} stopOpacity={0.05} />
                        </linearGradient>
                      </defs>
                      <CartesianGrid 
                        strokeDasharray="3 3" 
                        stroke={alpha(theme.palette.divider, 0.3)}
                      />
                      <XAxis
                        dataKey="date"
                        tickFormatter={(value) => new Date(value).toLocaleDateString('en-IN', { month: 'short', year: '2-digit' })}
                        stroke={theme.palette.text.secondary}
                        fontSize={12}
                      />
                      <YAxis
                        tickFormatter={(value) => `₹${(value / 100000).toFixed(1)}L`}
                        stroke={theme.palette.text.secondary}
                        fontSize={12}
                      />
                      <Tooltip content={<CustomTooltip />} />
                      
                      <Area
                        type="monotone"
                        dataKey="investment"
                        stroke={theme.palette.primary.main}
                        strokeWidth={3}
                        fill="url(#investmentGradient)"
                        name="Investment"
                      />
                      
                      <Area
                        type="monotone"
                        dataKey="value"
                        stroke={theme.palette.success.main}
                        strokeWidth={4}
                        fill="url(#valueGradient)"
                        name="Portfolio Value"
                      />
                    </AreaChart>
                  </ResponsiveContainer>
                </Box>

                {/* Legend */}
                <Box sx={{ 
                  display: 'flex', 
                  justifyContent: 'center', 
                  gap: 4, 
                  mt: 3,
                  flexWrap: 'wrap'
                }}>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                    <Box
                      sx={{
                        width: 20,
                        height: 4,
                        background: `linear-gradient(90deg, ${theme.palette.primary.main}, transparent)`,
                        borderRadius: 2,
                      }}
                    />
                    <Typography variant="body2" color="text.secondary" fontWeight={600}>
                      Cumulative Investment
                    </Typography>
                  </Box>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                    <Box
                      sx={{
                        width: 20,
                        height: 4,
                        background: `linear-gradient(90deg, ${theme.palette.success.main}, transparent)`,
                        borderRadius: 2,
                      }}
                    />
                    <Typography variant="body2" color="text.secondary" fontWeight={600}>
                      Portfolio Value
                    </Typography>
                  </Box>
                </Box>
              </Paper>
            )}

            {/* Performance Metrics */}
            <Box sx={{ 
              display: 'flex', 
              gap: 2, 
              flexWrap: 'wrap', 
              justifyContent: 'center' 
            }}>
              <Chip
                icon={<Calculate sx={{ fontSize: '18px !important' }} />}
                label={`Total Gains: ${formatCurrency(result.currentValue - result.totalInvested)}`}
                sx={{
                  backgroundColor: alpha(theme.palette.success.main, 0.1),
                  color: theme.palette.success.main,
                  fontWeight: 700,
                  fontSize: '0.9rem',
                  px: 2,
                  py: 1,
                  height: 'auto',
                  '& .MuiChip-icon': {
                    color: theme.palette.success.main,
                  },
                }}
              />
              <Chip
                icon={<TrendingUp sx={{ fontSize: '18px !important' }} />}
                label={`${(result.currentValue / result.totalInvested).toFixed(2)}x Returns`}
                sx={{
                  backgroundColor: alpha(theme.palette.info.main, 0.1),
                  color: theme.palette.info.main,
                  fontWeight: 700,
                  fontSize: '0.9rem',
                  px: 2,
                  py: 1,
                  height: 'auto',
                  '& .MuiChip-icon': {
                    color: theme.palette.info.main,
                  },
                }}
              />
            </Box>
          </Box>
        </Fade>
      )}
    </Box>
  );
}