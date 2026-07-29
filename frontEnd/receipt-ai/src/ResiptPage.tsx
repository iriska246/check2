import { useState } from "react";

import {
  Box,
  Button,
  Card,
  CardContent,
  Chip,
  CircularProgress,
  Container,
  Stack,
  Typography,
} from "@mui/material";
import CloudUploadIcon from "@mui/icons-material/CloudUpload";
import api from "./services/api"

const mockResult = {
  store: "Costco",
  total: "$53.21",
  date: "July 1, 2026",
  categories: [
    "🛒 Groceries",
    "🥛 Dairy",
    "🍞 Bakery",
    "☕ Coffee",
  ],
};

export default function ReceiptPage() {
  const [image, setImage] = useState<string>();
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<any>(null);
/*
  const handleUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    setImage(URL.createObjectURL(file));
    setResult(null);
    setLoading(true);

    // Mock AI
    setTimeout(() => {
      setLoading(false);
      setResult(mockResult);
    }, 2500);
  };
*/

const handleUpload = async (
  event: React.ChangeEvent<HTMLInputElement>
) => {
  const file = event.target.files?.[0];
  if (!file) return;

  setImage(URL.createObjectURL(file));
  setLoading(true);
  setResult(null);

  const formData = new FormData();
  formData.append("file", file);

  try {
    const response = await api.post(
      "/api/upload",
      formData,
      {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      }
    );

    setResult(response.data);
  } catch (error) {
    console.error(error);
    alert("Failed to upload receipt.");
  } finally {
    setLoading(false);
  }
};
  return (
    <Box
      sx={{
        minHeight: "100vh",
        background:
          "linear-gradient(180deg,#FFE4F2 0%,#F7F3FF 50%,#EAF6FF 100%)",
        py: 6,
      }}
    >
      <Container maxWidth="md">
        <Typography
          variant="h3"
          textAlign="center"
          fontWeight="bold"
          color="#d81b60"
        >
          🌸 Where Does This Receipt Go?
        </Typography>

        <Typography
          textAlign="center"
          color="text.secondary"
          mb={5}
        >
          Upload your receipt and let AI organize everything for you ✨
        </Typography>

        {/* Upload */}

        <Card
          sx={{
            borderRadius: 5,
            p: 4,
            textAlign: "center",
            border: "3px dashed #ff80ab",
            bgcolor: "#fff9fc",
          }}
        >
          <CardContent>
            <CloudUploadIcon
              sx={{ fontSize: 70, color: "#ec407a" }}
            />

            <Typography variant="h6" mt={2}>
              Drag your receipt here
            </Typography>

            <Typography color="text.secondary" mb={3}>
              JPG • PNG • PDF
            </Typography>

            <Button
              variant="contained"
              component="label"
              sx={{
                borderRadius: 10,
                px: 4,
                bgcolor: "#ec407a",
              }}
            >
              Choose Receipt

              <input
                hidden
                type="file"
                accept="image/*,.pdf"
                onChange={handleUpload}
              />
            </Button>
          </CardContent>
        </Card>

        {/* Preview */}

        {image && (
          <Card sx={{ mt: 4, borderRadius: 5 }}>
            <CardContent>
              <Typography variant="h6" mb={2}>
                🖼 Receipt Preview
              </Typography>

              <Box
                component="img"
                src={image}
                sx={{
                  width: "100%",
                  maxHeight: 500,
                  objectFit: "contain",
                  borderRadius: 3,
                }}
              />
            </CardContent>
          </Card>
        )}

        {/* AI */}

        {loading && (
          <Card sx={{ mt: 4, borderRadius: 5 }}>
            <CardContent sx={{ textAlign: "center" }}>
              <CircularProgress />

              <Typography mt={3}>
                🌸 Anime AI is reading your receipt...
              </Typography>

              <Typography color="text.secondary">
                ✨ Detecting store...
              </Typography>

              <Typography color="text.secondary">
                ✨ Reading items...
              </Typography>

              <Typography color="text.secondary">
                ✨ Organizing categories...
              </Typography>
            </CardContent>
          </Card>
        )}

        {/* Result */}

        {result && (
          <Card
            sx={{
              mt: 4,
              borderRadius: 5,
              bgcolor: "#ffffff",
            }}
          >
            <CardContent>
              <Typography variant="h5" mb={3}>
                🎉 Receipt Summary
              </Typography>

              <Typography>
                <b>🏪 Store:</b> {result.store}
              </Typography>

              <Typography>
                <b>📅 Date:</b> {result.date}
              </Typography>

              <Typography mb={3}>
                <b>💰 Total:</b> {result.total}
              </Typography>

              <Typography variant="h6" mb={2}>
                Categories
              </Typography>

              <Stack direction="row" spacing={1} flexWrap="wrap">
                {result.categories.map((cat: string) => (
                  <Chip
                    key={cat}
                    label={cat}
                    color="secondary"
                    sx={{
                      m: 0.5,
                      fontSize: 16,
                      borderRadius: 5,
                    }}
                  />
                ))}
              </Stack>

              <Box
                sx={{
                  mt: 4,
                  p: 3,
                  borderRadius: 4,
                  bgcolor: "#fff0f6",
                }}
              >
                <Typography variant="h6">
                  🌸 AI Assistant
                </Typography>

                <Typography>
                  Great! I found your receipt and sorted your expenses.
                  You spent most of your money on groceries today! ✨
                </Typography>
              </Box>
            </CardContent>
          </Card>
        )}
      </Container>
    </Box>
  );
}