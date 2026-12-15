export function requiredEnv(name: 'MONGO_URI' | 'JWT_SECRET'): string {
  const value = process.env[name]
  if (!value) throw new Error('Missing environment variable ' + name)
  return value
}
