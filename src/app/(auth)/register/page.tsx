"use client";

import * as React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation } from "@tanstack/react-query";
import { Loader2 } from "lucide-react";
import { toast } from "sonner";

import { useAuthStore } from "@/lib/stores/auth-store";
import { authApi } from "@/lib/api/auth";
import { registerSchema, type RegisterInput } from "@/lib/validations/auth";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import type { ApiError } from "@/lib/api/client";
import type { AxiosError } from "axios";

export default function RegisterPage() {
  const router = useRouter();
  const setAuth = useAuthStore((state) => state.setAuth);

  const form = useForm<RegisterInput>({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      name: "",
      email: "",
      password: "",
      password_confirmation: "",
    },
  });

  const registerMutation = useMutation({
    mutationFn: (data: RegisterInput & { role?: string }) => authApi.register(data),
    onSuccess: (response) => {
      const { user, token } = response.data.data;
      setAuth(user, token);
      toast.success("Pendaftaran berhasil!", {
        description: `Selamat datang di RunUp, ${user.name}!`,
      });
      // Redirect based on role
      if (user.role === "organizer") router.push("/organizer");
      else router.push("/runner");
    },
    onError: (error: AxiosError<ApiError>) => {
      const errors = error.response?.data?.errors;
      if (errors) {
        // Set specific field errors if returned by Laravel Form Request
        Object.keys(errors).forEach((key) => {
          form.setError(key as any, {
            type: "server",
            message: errors[key][0],
          });
        });
      } else {
        toast.error("Gagal mendaftar", {
          description: error.response?.data?.message || "Terjadi kesalahan sistem",
        });
      }
    },
  });

  function onSubmit(data: RegisterInput) {
    // We append the role state from external selection (if we had tabs)
    // Defaulting to runner based on the current simple form
    const payload = { ...data, role: "runner" }; 
    registerMutation.mutate(payload);
  }

  return (
    <div className="flex flex-col space-y-2 text-center w-full">
      <h1 className="text-2xl font-semibold tracking-tight">Buat Akun</h1>
      <p className="text-sm text-muted-foreground">
        Isi data diri untuk bergabung dengan komunitas
      </p>

      <div className="grid gap-6 pt-4 text-left">
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
            <FormField
              control={form.control}
              name="name"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Nama Lengkap</FormLabel>
                  <FormControl>
                    <Input
                      placeholder="Budi Santoso"
                      disabled={registerMutation.isPending}
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="email"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Email</FormLabel>
                  <FormControl>
                    <Input
                      placeholder="nama@email.com"
                      type="email"
                      autoCapitalize="none"
                      autoComplete="email"
                      disabled={registerMutation.isPending}
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="password"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Password</FormLabel>
                  <FormControl>
                    <Input
                      placeholder="••••••••"
                      type="password"
                      disabled={registerMutation.isPending}
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="password_confirmation"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Konfirmasi Password</FormLabel>
                  <FormControl>
                    <Input
                      placeholder="••••••••"
                      type="password"
                      disabled={registerMutation.isPending}
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <Button className="w-full mt-2" type="submit" disabled={registerMutation.isPending}>
              {registerMutation.isPending && (
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              )}
              Daftar
            </Button>
          </form>
        </Form>
      </div>

      <p className="px-8 text-center text-sm text-muted-foreground pt-4">
        Sudah punya akun?{" "}
        <Link
          href="/login"
          className="underline underline-offset-4 hover:text-primary"
        >
          Masuk di sini
        </Link>
      </p>
    </div>
  );
}
