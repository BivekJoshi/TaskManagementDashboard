'use client'

import { zodResolver } from '@hookform/resolvers/zod'
import { motion } from 'framer-motion'
import { CheckCircle2Icon } from 'lucide-react'
import { useRouter } from 'next/navigation'
import { useForm } from 'react-hook-form'
import { toast } from 'sonner'

import { FormField, errorId } from '@/components/common/form-field'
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
import { APP_NAME, DEMO_CREDENTIALS, ROUTES } from '@/constants'
import { normalizeError } from '@/lib/errors'
import { EASE_OUT } from '@/lib/motion'
import { credentialsSchema } from '@/lib/validation'
import type { CredentialsInput } from '@/lib/validation'
import { useLoginMutation } from '@/services/auth-api'
import { useAppDispatch } from '@/store/hooks'
import { credentialsReceived } from '@/store/slices/auth-slice'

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
        description: normalizeError(error).message,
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
            <FormField id="email" label="Email" error={errors.email?.message}>
              <Input
                id="email"
                type="email"
                autoComplete="email"
                placeholder="you@example.com"
                aria-invalid={Boolean(errors.email)}
                aria-describedby={errors.email ? errorId('email') : undefined}
                {...register('email')}
              />
            </FormField>

            <FormField
              id="password"
              label="Password"
              error={errors.password?.message}
            >
              <Input
                id="password"
                type="password"
                autoComplete="current-password"
                aria-invalid={Boolean(errors.password)}
                aria-describedby={
                  errors.password ? errorId('password') : undefined
                }
                {...register('password')}
              />
            </FormField>

            <Button type="submit" disabled={isLoading} className="mt-2 w-full">
              {isLoading ? <Spinner label="Signing in" /> : null}
              {isLoading ? 'Signing in…' : 'Sign in'}
            </Button>
          </form>
        </CardContent>
      </Card>

      <p className="text-muted-foreground mt-6 text-center text-xs">
        Demo credentials are prefilled. Authentication is mocked, and no account
        is created.
      </p>
    </motion.div>
  )
}
