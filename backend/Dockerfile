# Use Node.js 22 as the base image
FROM node:22-bookworm-slim

# Set working directory inside the container
WORKDIR /app

# Copy package files
COPY package*.json ./

# Install production dependencies
RUN npm ci --omit=dev

# Copy application source code
COPY src ./src

# Create database directory and set permissions
RUN mkdir -p /app/database && chown -R node:node /app

# Run as a non-root user
USER node

# Document the application port
EXPOSE 5000

# Start the backend
CMD ["npm", "start"]
