'use client'

import { zodResolver } from '@hookform/resolvers/zod'
import { motion } from 'framer-motion'
import { CheckCircle2Icon } from 'lucide-react'
import { useRouter } from 'next/navigation'
import { useForm } from 'react-hook-form'
import { toast } from 'sonner'

import { Spinner } from '@/components/common/loading'
import { Button } from '@/components/ui/button'
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { APP_NAME, DEMO_CREDENTIALS, ROUTES } from '@/constants'
import { EASE_OUT } from '@/lib/motion'
import { credentialsSchema } from '@/lib/validation'
import type { CredentialsInput } from '@/lib/validation'
import { useLoginMutation } from '@/services/authApi'
import { useAppDispatch } from '@/store/hooks'
import { credentialsReceived } from '@/store/slices/authSlice'
import { normaliseError } from '@/utils'

export function LoginForm() {
  const [login, { isLoading }] = useLoginMutation()
  const dispatch = useAppDispatch()
  const router = useRouter()

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<CredentialsInput>({
    resolver: zodResolver(credentialsSchema),
    defaultValues: DEMO_CREDENTIALS,
  })

  async function onSubmit(values: CredentialsInput) {
    try {
      const result = await login(values).unwrap()
      dispatch(credentialsReceived(result))
      toast.success(`Welcome back, ${result.user.name}`)
      router.replace(ROUTES.dashboard)
    } catch (error) {
      toast.error('Could not sign you in', {
        description: normaliseError(
          error as Parameters<typeof normaliseError>[0],
        ).message,
      })
    }
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, ease: EASE_OUT }}
      className="w-full max-w-sm"
    >
      <Card>
        <CardHeader className="items-center text-center">
          <span className="bg-primary text-primary-foreground mx-auto mb-3 flex size-11 items-center justify-center rounded-xl">
            <CheckCircle2Icon className="size-6" aria-hidden />
          </span>
          <CardTitle className="text-xl">Sign in to {APP_NAME}</CardTitle>
          <CardDescription>
            Any valid email and a six-character password will do.
          </CardDescription>
        </CardHeader>

        <CardContent>
          <form
            onSubmit={handleSubmit(onSubmit)}
            noValidate
            className="grid gap-4"
          >
            <div className="grid gap-2">
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                type="email"
                autoComplete="email"
                placeholder="you@example.com"
                aria-invalid={Boolean(errors.email)}
                aria-describedby={errors.email ? 'email-error' : undefined}
                {...register('email')}
              />
              {errors.email ? (
                <p
                  id="email-error"
                  role="alert"
                  className="text-destructive text-xs"
                >
                  {errors.email.message}
                </p>
              ) : null}
            </div>

            <div className="grid gap-2">
              <Label htmlFor="password">Password</Label>
              <Input
                id="password"
                type="password"
                autoComplete="current-password"
                aria-invalid={Boolean(errors.password)}
                aria-describedby={
                  errors.password ? 'password-error' : undefined
                }
                {...register('password')}
              />
              {errors.password ? (
                <p
                  id="password-error"
                  role="alert"
                  className="text-destructive text-xs"
                >
                  {errors.password.message}
                </p>
              ) : null}
            </div>

            <Button type="submit" disabled={isLoading} className="mt-2 w-full">
              {isLoading ? <Spinner label="Signing in" /> : null}
              {isLoading ? 'Signing in…' : 'Sign in'}
            </Button>
          </form>
        </CardContent>
      </Card>

      <p className="text-muted-foreground mt-6 text-center text-xs">
        Demo credentials are prefilled. Authentication is mocked — no account is
        created.
      </p>
    </motion.div>
  )
}
