import { MetadataRoute } from 'next'

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: process.env.NEXTAUTH_URL!,
      lastModified: new Date(),
    },
    {
      url: `${process.env.NEXTAUTH_URL!}/signin`,
      lastModified: new Date(),
    },
    {
      url: `${process.env.NEXTAUTH_URL!}/signup`,
      lastModified: new Date(),
    },
    {
      url: `${process.env.NEXTAUTH_URL!}/forgot-password`,
      lastModified: new Date(),
    },
    {
      url: `${process.env.NEXTAUTH_URL!}/salons`,
      lastModified: new Date(),
    },
    {
      url: `${process.env.NEXTAUTH_URL!}/terms-service`,
      lastModified: new Date(),
    },
    {
      url: `${process.env.NEXTAUTH_URL!}terms-use`,
      lastModified: new Date(),
    },
    {
      url: `${process.env.NEXTAUTH_URL!}/privacy`,
      lastModified: new Date(),
    },
    {
      url: `${process.env.NEXTAUTH_URL!}/provider`,
      lastModified: new Date(),
    },
    {
      url: `${process.env.NEXTAUTH_URL!}/provider/signin`,
      lastModified: new Date(),
    },
    {
      url: `${process.env.NEXTAUTH_URL!}/provider/signup`,
      lastModified: new Date(),
    },
    {
      url: `${process.env.NEXTAUTH_URL!}/provider/forgot-password`,
      lastModified: new Date(),
    },
  ]
}