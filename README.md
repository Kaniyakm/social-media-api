Why whitelist IP addresses in production?

Whitelisting IP addresses restricts who can access your database.

If you allow 0.0.0.0/0:

Anyone on the internet can attempt to connect

Increases risk of:

Brute-force attacks

Credential stuffing

Data breaches

Unauthorized data access

In production, you should:

Allow only your server's IP

Or allow only specific trusted IP ranges

This reduces attack surface.

2️⃣ What is dotenv used for?

dotenv loads environment variables from a .env file into process.env.

Why it's important:

Keeps sensitive data (passwords, API keys) out of source code

Prevents exposing secrets on GitHub

Makes app configurable per environment

Other production methods for environment variables:

Hosting platform environment settings:

Heroku Config Vars

Render Environment Variables

Vercel Environment Variables

Docker environment variables

Cloud secret managers:

AWS Secrets Manager

Azure Key Vault

Google Secret Manager