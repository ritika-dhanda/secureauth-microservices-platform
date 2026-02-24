# Use official Node image
FROM node:18

# Create app directory inside container
WORKDIR /app

# Copy package.json and package-lock.json first
COPY package*.json ./

# Install dependencies
RUN npm install

# Copy rest of application code
COPY . .

# Expose port
EXPOSE 4000

# Start the application
CMD ["node", "src/server.js"]