import React, { useState } from 'react';
import Head from 'next/head';
import Link from 'next/link';
import { useRouter } from 'next/router';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useAuthStore } from '@/store/auth.store';
import { authService } from '@/services/auth.service';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/Card';
import { Eye, EyeOff, Mail, Lock, ArrowLeft, User, Phone } from 'lucide-react';
import toast from 'react-hot-toast';

const registerSchema = z.object({
  email: z.string().email('Email invalide'),
  password: z.string().min(6, 'Le mot de passe doit contenir au moins 6 caractères'),
  name: z.string().min(2, 'Le nom doit contenir au moins 2 caractères'),
  role: z.enum(['CLIENT', 'PROVIDER']),
  phone: z.string().optional(),
});

type RegisterFormData = z.infer<typeof registerSchema>;

export default function RegisterPage() {
  const router = useRouter();
  const { setUser, setLoading } = useAuthStore();
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
    watch,
  } = useForm<RegisterFormData>({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      role: 'CLIENT',
    },
  });

  const selectedRole = watch('role');

  const onSubmit = async (data: RegisterFormData) => {
    try {
      setIsLoading(true);
      setLoading(true);
      
      const response = await authService.register(data);
      
      setUser(response.user);
      toast.success('Compte créé avec succès !');
      
      // Redirect based on user role
      if (response.user.role === 'ADMIN') {
        router.push('/admin');
      } else if (response.user.role === 'PROVIDER') {
        router.push('/provider/dashboard');
      } else {
        router.push('/');
      }
    } catch (error: any) {
      toast.error(error.response?.data?.message || 'Erreur lors de la création du compte');
    } finally {
      setIsLoading(false);
      setLoading(false);
    }
  };

  return (
    <>
      <Head>
        <title>Inscription - Marketplace</title>
        <meta name="description" content="Créez votre compte Marketplace" />
      </Head>

      <div className="min-h-screen bg-background flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-md w-full space-y-8">
          {/* Header */}
          <div className="text-center">
            <Link href="/" className="inline-flex items-center text-primary hover:text-primary/80 transition-colors mb-6">
              <ArrowLeft className="h-4 w-4 mr-2" />
              Retour à l'accueil
            </Link>
            
            <div className="flex justify-center mb-6">
              <div className="h-12 w-12 bg-primary rounded-lg flex items-center justify-center">
                <span className="text-primary-foreground font-bold text-xl">M</span>
              </div>
            </div>
            
            <h2 className="text-3xl font-bold text-foreground">
              Créer un compte
            </h2>
            <p className="mt-2 text-muted-foreground">
              Rejoignez la communauté Marketplace
            </p>
          </div>

          {/* Register Form */}
          <Card>
            <CardHeader>
              <CardTitle>Créer un compte</CardTitle>
              <CardDescription>
                Remplissez les informations ci-dessous pour créer votre compte
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                {/* Name */}
                <div>
                  <Input
                    {...register('name')}
                    type="text"
                    label="Nom complet"
                    placeholder="Votre nom complet"
                    error={errors.name?.message}
                    className="pl-10"
                    icon={<User className="h-4 w-4" />}
                    required
                  />
                </div>

                {/* Email */}
                <div>
                  <Input
                    {...register('email')}
                    type="email"
                    label="Email"
                    placeholder="votre@email.com"
                    error={errors.email?.message}
                    className="pl-10"
                    icon={<Mail className="h-4 w-4" />}
                    required
                  />
                </div>

                {/* Password */}
                <div>
                  <div className="relative">
                    <Input
                      {...register('password')}
                      type={showPassword ? 'text' : 'password'}
                      label="Mot de passe"
                      placeholder="Votre mot de passe"
                      error={errors.password?.message}
                      className="pl-10 pr-10"
                      icon={<Lock className="h-4 w-4" />}
                      required
                    />
                    <button
                      type="button"
                      className="absolute right-3 top-1/2 transform -translate-y-1/2 text-muted-foreground hover:text-foreground"
                      onClick={() => setShowPassword(!showPassword)}
                    >
                      {showPassword ? (
                        <EyeOff className="h-4 w-4" />
                      ) : (
                        <Eye className="h-4 w-4" />
                      )}
                    </button>
                  </div>
                </div>

                {/* Phone */}
                <div>
                  <Input
                    {...register('phone')}
                    type="tel"
                    label="Téléphone (optionnel)"
                    placeholder="+1234567890"
                    className="pl-10"
                    icon={<Phone className="h-4 w-4" />}
                  />
                </div>

                {/* Role Selection */}
                <div>
                  <label className="text-sm font-medium text-foreground mb-3 block">
                    Type de compte
                  </label>
                  <div className="grid grid-cols-2 gap-4">
                    <label className="relative">
                      <input
                        {...register('role')}
                        type="radio"
                        value="CLIENT"
                        className="sr-only"
                      />
                      <div className={`p-4 border rounded-lg cursor-pointer transition-colors ${
                        selectedRole === 'CLIENT' 
                          ? 'border-primary bg-primary/5' 
                          : 'border-input hover:bg-accent'
                      }`}>
                        <div className="text-center">
                          <div className="text-lg font-semibold mb-1">Client</div>
                          <div className="text-sm text-muted-foreground">
                            Rechercher des services
                          </div>
                        </div>
                      </div>
                    </label>
                    
                    <label className="relative">
                      <input
                        {...register('role')}
                        type="radio"
                        value="PROVIDER"
                        className="sr-only"
                      />
                      <div className={`p-4 border rounded-lg cursor-pointer transition-colors ${
                        selectedRole === 'PROVIDER' 
                          ? 'border-primary bg-primary/5' 
                          : 'border-input hover:bg-accent'
                      }`}>
                        <div className="text-center">
                          <div className="text-lg font-semibold mb-1">Prestataire</div>
                          <div className="text-sm text-muted-foreground">
                            Offrir des services
                          </div>
                        </div>
                      </div>
                    </label>
                  </div>
                </div>

                {/* Terms and Conditions */}
                <div className="flex items-start space-x-2">
                  <input
                    type="checkbox"
                    id="terms"
                    className="mt-1"
                    required
                  />
                  <label htmlFor="terms" className="text-sm text-muted-foreground">
                    J'accepte les{' '}
                    <Link href="/terms" className="text-primary hover:underline">
                      conditions d'utilisation
                    </Link>{' '}
                    et la{' '}
                    <Link href="/privacy" className="text-primary hover:underline">
                      politique de confidentialité
                    </Link>
                  </label>
                </div>

                {/* Submit Button */}
                <Button
                  type="submit"
                  className="w-full"
                  loading={isLoading}
                  disabled={isLoading}
                >
                  Créer un compte
                </Button>
              </form>

              {/* Divider */}
              <div className="mt-6">
                <div className="relative">
                  <div className="absolute inset-0 flex items-center">
                    <div className="w-full border-t border-border" />
                  </div>
                  <div className="relative flex justify-center text-sm">
                    <span className="px-2 bg-background text-muted-foreground">
                      Ou continuer avec
                    </span>
                  </div>
                </div>
              </div>

              {/* Social Login */}
              <div className="mt-6 grid grid-cols-2 gap-3">
                <Button variant="outline" className="w-full">
                  <svg className="h-4 w-4 mr-2" viewBox="0 0 24 24">
                    <path
                      fill="currentColor"
                      d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                    />
                    <path
                      fill="currentColor"
                      d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                    />
                    <path
                      fill="currentColor"
                      d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                    />
                    <path
                      fill="currentColor"
                      d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                    />
                  </svg>
                  Google
                </Button>
                <Button variant="outline" className="w-full">
                  <svg className="h-4 w-4 mr-2" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                  </svg>
                  Facebook
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Login link */}
          <div className="text-center">
            <p className="text-muted-foreground">
              Déjà un compte ?{' '}
              <Link href="/auth/login" className="text-primary hover:text-primary/80 font-medium">
                Se connecter
              </Link>
            </p>
          </div>
        </div>
      </div>
    </>
  );
}

