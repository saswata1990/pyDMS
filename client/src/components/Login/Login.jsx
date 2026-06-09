import React, { useState } from 'react'
import {
  Box,
  Card,
  CardContent,
  Container,
  Typography,
  TextField,
  Button,
  IconButton,
  InputAdornment,
  CircularProgress,
  Alert,
  Stack,
} from "@mui/material";

import {
  Visibility,
  VisibilityOff,
  Description,
} from "@mui/icons-material";


import { useForm } from 'react-hook-form'
import { useNavigate } from 'react-router-dom'
import api from '../../api/axios'
import { useAuth } from '../../context/AuthContext'

function Login() {

    const navigate = useNavigate()
    const { login } = useAuth()




    const [showPassword, setShowPassword] = useState(false);
    const [apiError, setApiError] = useState("");
    const [loading, setLoading] = useState(false);

    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm();

    const onSubmit = async (data) => {
    try {
      setLoading(true);
      setApiError("");

      const response = await api.post("/api/login", JSON.stringify( {
        username: data.email,
        password: data.password,
      }));

      login(
        response.data.token,
        response.data.user
      );

      navigate("/dashboard");
    } catch (error) {
      setApiError(
        error?.response?.data?.message ||
        "Invalid username or password"
      );
    } finally {
      setLoading(false);
    }
  };


  return (
    <Container maxWidth="sm">

      <Card sx={{ mt: 12 }}>

        <CardContent>

          <Typography
            variant="h4"
            gutterBottom
          >
            Document Management System
          </Typography>

          {apiError && (
              <Alert
                severity="error"
                sx={{ mb: 3 }}
              >
                {apiError}
              </Alert>
            )}

          <form onSubmit={handleSubmit(onSubmit)}>
            <Stack spacing={3}>
                <TextField
                  label="Email Address"
                  fullWidth
                  autoFocus
                  {...register("email", {
                    required:
                      "Email is required",
                    pattern: {
                      value:
                        /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                      message:
                        "Enter valid email",
                    },
                  })}
                  error={!!errors.email}
                  helperText={
                    errors.email?.message
                  }
                />

                <TextField
                  label="Password"
                  fullWidth
                  type={
                    showPassword
                      ? "text"
                      : "password"
                  }
                  {...register("password", {
                    required:
                      "Password is required",
                    minLength: {
                      value: 6,
                      message:
                        "Minimum 6 characters",
                    },
                  })}
                  error={!!errors.password}
                  helperText={
                    errors.password?.message
                  }
                  InputProps={{
                    endAdornment: (
                      <InputAdornment position="end">
                        <IconButton
                          onClick={() =>
                            setShowPassword(
                              !showPassword
                            )
                          }
                        >
                          {showPassword ? (
                            <VisibilityOff />
                          ) : (
                            <Visibility />
                          )}
                        </IconButton>
                      </InputAdornment>
                    ),
                  }}
                />

                <Button
                  type="submit"
                  variant="contained"
                  size="large"
                  disabled={loading}
                  sx={{
                    py: 1.5,
                    fontSize: "1rem",
                  }}
                >
                  {loading ? (
                    <CircularProgress
                      size={25}
                      color="inherit"
                    />
                  ) : (
                    "LOGIN"
                  )}
                </Button>
            </Stack>
          </form>

        </CardContent>

      </Card>

    </Container>
  )
}

export default Login