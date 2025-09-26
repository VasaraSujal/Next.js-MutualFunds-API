// components/FundCard.tsx
"use client";

import {
  Card,
  CardActionArea,
  CardContent,
  Typography,
  Box,
  Avatar,
  useTheme,
  alpha,
  LinearProgress,
} from "@mui/material";
import { TrendingUp, TrendingDown, AccountBalance } from "@mui/icons-material";
import Link from "next/link";

export default function FundCard({ fund }: { fund: any }) {
  const theme = useTheme();

  // --- Safely extract dynamic data ---
  const hasNav = fund.nav != null && fund.nav !== "";
  const hasReturns1Y = typeof fund.returns1Y === "number" || (typeof fund.returns1Y === "string" && !isNaN(parseFloat(fund.returns1Y)));
  const hasRiskLevel = typeof fund.riskLevel === "number" && fund.riskLevel >= 1 && fund.riskLevel <= 5;
  const hasCategory = typeof fund.category === "string" && fund.category.trim() !== "";
  const hasSchemeCode = fund.schemeCode != null;

  // Format 1Y return
  let formattedReturn: string | null = null;
  let isPositiveReturn = false;
  if (hasReturns1Y) {
    const num = typeof fund.returns1Y === "string" 
      ? parseFloat(fund.returns1Y) 
      : fund.returns1Y;
    if (!isNaN(num)) {
      formattedReturn = `${num >= 0 ? '+' : ''}${num.toFixed(2)}%`;
      isPositiveReturn = num >= 0;
    }
  }

  // Format NAV
  let formattedNav: string | null = null;
  if (hasNav) {
    if (typeof fund.nav === "number") {
      formattedNav = `₹${fund.nav.toFixed(2)}`;
    } else {
      const clean = String(fund.nav).replace(/[^0-9.]/g, "");
      formattedNav = clean ? `₹${parseFloat(clean).toFixed(2)}` : "—";
    }
  }

  // Risk
  const riskLabels = ["Low", "Low-Medium", "Medium", "Medium-High", "High"];
  const riskLabel = hasRiskLevel ? riskLabels[Math.min(Math.floor(fund.riskLevel) - 1, 4)] : null;
  const riskValue = hasRiskLevel ? (fund.riskLevel / 5) * 100 : 0;
  const riskColor = hasRiskLevel
    ? fund.riskLevel <= 2
      ? theme.palette.success.main
      : fund.riskLevel <= 4
      ? theme.palette.warning.main
      : theme.palette.error.main
    : theme.palette.grey[400];

  return (
    <Card
      sx={{
        height: "100%",
        display: "flex",
        flexDirection: "column",
        borderRadius: 2.5,
        overflow: "hidden",
        background: `linear-gradient(145deg, ${alpha(theme.palette.background.paper, 0.85)}, ${alpha(theme.palette.background.default, 0.95)})`,
        backdropFilter: "blur(6px)",
        border: `1px solid ${alpha(theme.palette.divider, 0.3)}`,
        boxShadow: "0 4px 20px rgba(0,0,0,0.05)",
        transition: "transform 0.3s ease, box-shadow 0.3s ease",
        "&:hover": {
          transform: "translateY(-6px)",
          boxShadow: "0 6px 25px rgba(0,0,0,0.12)",
        },
      }}
    >
      <Link href={`/scheme/${fund.schemeCode}`} passHref legacyBehavior>
        <CardActionArea
          disableRipple
          sx={{
            height: "100%",
            display: "flex",
            flexDirection: "column",
            p: 2.5,
            "&:hover": { backgroundColor: "transparent" },
          }}
        >
          <CardContent
            sx={{
              p: 0,
              width: "100%",
              display: "flex",
              flexDirection: "column",
              flexGrow: 1,
            }}
          >
            {/* Category Tag */}
            {hasCategory && (
              <Box
                sx={{
                  alignSelf: "flex-start",
                  px: 1.4,
                  py: 0.5,
                  borderRadius: 50,
                  mb: 1.5,
                  bgcolor: alpha(theme.palette.primary.main, 0.1),
                  color: theme.palette.primary.main,
                  fontWeight: 600,
                  fontSize: "0.75rem",
                  textTransform: "uppercase",
                  letterSpacing: "0.5px",
                }}
              >
                {fund.category}
              </Box>
            )}

            {/* Fund Icon + Name */}
            <Box
              sx={{
                display: "flex",
                alignItems: "flex-start",
                gap: 1.8,
                mb: 2,
                minHeight: 60,
              }}
            >
              <Avatar
                sx={{
                  width: 52,
                  height: 52,
                  bgcolor: alpha(theme.palette.primary.main, 0.12),
                  color: theme.palette.primary.main,
                  flexShrink: 0,
                }}
              >
                <AccountBalance sx={{ fontSize: 28 }} />
              </Avatar>
              <Typography
                variant="h6"
                fontWeight={600}
                sx={{
                  lineHeight: 1.35,
                  overflow: "hidden",
                  textOverflow: "ellipsis",
                  display: "-webkit-box",
                  WebkitLineClamp: 2,
                  WebkitBoxOrient: "vertical",
                }}
              >
                {fund.schemeName || "Unnamed Fund"}
              </Typography>
            </Box>

            {/* Metrics Row */}
            {(hasNav || formattedReturn) && (
              <Box
                sx={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "flex-end",
                  width: "100%",
                  minHeight: 40,
                  mb: hasRiskLevel ? 1.5 : 2,
                }}
              >
                {hasNav && (
                  <Box>
                    <Typography variant="caption" color="text.secondary">
                      NAV
                    </Typography>
                    <Typography variant="body2" fontWeight={600}>
                      {formattedNav || "—"}
                    </Typography>
                  </Box>
                )}

                {formattedReturn && (
                  <Box sx={{ display: "flex", alignItems: "center", gap: 0.5 }}>
                    {isPositiveReturn ? (
                      <TrendingUp sx={{ fontSize: 16, color: "success.main" }} />
                    ) : (
                      <TrendingDown sx={{ fontSize: 16, color: "error.main" }} />
                    )}
                    <Typography
                      variant="body2"
                      fontWeight={600}
                      color={isPositiveReturn ? "success.main" : "error.main"}
                    >
                      {formattedReturn}
                    </Typography>
                  </Box>
                )}
              </Box>
            )}

            {/* Risk Level */}
            {hasRiskLevel && (
              <Box sx={{ mt: "auto", pt: 1 }}>
                <Box sx={{ display: "flex", justifyContent: "space-between", mb: 0.5 }}>
                  <Typography variant="caption" color="text.secondary">
                    Risk Level
                  </Typography>
                  <Typography variant="caption" fontWeight={600} color={riskColor}>
                    {riskLabel}
                  </Typography>
                </Box>
                <LinearProgress
                  variant="determinate"
                  value={riskValue}
                  sx={{
                    height: 6,
                    borderRadius: 3,
                    bgcolor: alpha(theme.palette.grey[400], 0.2),
                    "& .MuiLinearProgress-bar": {
                      bgcolor: riskColor,
                      borderRadius: 3,
                    },
                  }}
                />
              </Box>
            )}

            {/* Scheme Code Footer */}
            {hasSchemeCode && (
              <Box
                sx={{
                  mt: "auto",
                  pt: 1.5,
                  borderTop: `1px dashed ${alpha(theme.palette.divider, 0.3)}`,
                  textAlign: "center",
                }}
              >
                <Typography variant="caption" color="text.disabled" sx={{ fontFamily: "monospace" }}>
                  Code: {fund.schemeCode}
                </Typography>
              </Box>
            )}
          </CardContent>
        </CardActionArea>
      </Link>
    </Card>
  );
}