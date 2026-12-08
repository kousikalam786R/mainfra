"use client";

import React from "react";
import Image from "next/image";
import { Box, Container, Grid, Paper } from "@mui/material";
import { motion } from "framer-motion";
import SectionHeader from "@/components/common/SectionHeader";

const partners = [
  { name: "Jindal Steel & Power", logo: "/partner/01.jpeg" },
  { name: "D.N. Homes", logo: "/partner/02.jpeg" },
  { name: "Tata Realty", logo: "/partner/03.jpeg" },
  { name: "SPD Reliable Contractors", logo: "/partner/04.jpeg" },
  { name: "Dalmia Bharat Group", logo: "/partner/05.jpeg" },
  { name: "TPCODL", logo: "/partner/06.jpeg" },
  { name: "Larsen & Toubro", logo: "/partner/07.jpeg" },
  { name: "Jindal Steel & Power", logo: "/partner/08.jpeg" },
  { name: "MGM Minerals", logo: "/partner/09.jpeg" },
  { name: "MAYFAIR Hotels & Resorts", logo: "/partner/10.jpeg" },
];

export default function PartnersSection() {
  return (
    <Box sx={{ py: { xs: 7, md: 9 }, bgcolor: "#F8FAFC" }}>
      <Container maxWidth="xl">
        <SectionHeader
          badge="Our Partners"
          title="Trusted By Leading"
          highlight="Organizations"
          subtitle="We partner with industry leaders across steel, realty, infrastructure, power, and hospitality to deliver reliable modular cabin solutions."
        />

        <Grid
          container
          spacing={{ xs: 1.5, sm: 2 }}
          sx={{ justifyContent: "center" }}
        >
          {partners.map((partner, index) => (
            <Grid key={`${partner.name}-${index}`} size={{ xs: 6, sm: 4, md: 3, lg: 2.4 }}>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.45, delay: index * 0.05 }}
                style={{ height: "100%" }}
              >
                <Paper
                  elevation={0}
                  sx={{
                    height: { xs: 112, sm: 128 },
                    px: 2,
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    justifyContent: "center",
                    textAlign: "center",
                    bgcolor: "white",
                    border: "1px solid rgba(15, 23, 42, 0.06)",
                    borderRadius: 2,
                    boxShadow: "0 8px 24px rgba(15, 23, 42, 0.04)",
                    transition: "all 0.25s ease",
                    "&:hover": {
                      borderColor: "rgba(21, 101, 192, 0.25)",
                      boxShadow: "0 14px 34px rgba(21, 101, 192, 0.10)",
                      transform: "translateY(-4px)",
                    },
                  }}
                >
                  <Box
                    sx={{
                      position: "relative",
                      width: "100%",
                      height: { xs: 72, sm: 82 },
                    }}
                  >
                    <Image
                      src={partner.logo}
                      alt={`${partner.name} partner logo`}
                      fill
                      sizes="(max-width: 600px) 50vw, (max-width: 900px) 33vw, 20vw"
                      style={{ objectFit: "contain", padding: "8px" }}
                    />
                  </Box>
                </Paper>
              </motion.div>
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  );
}
