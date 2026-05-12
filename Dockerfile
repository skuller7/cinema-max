# Use Node.js for building the Angular SSR app
FROM node:18

# Set the working directory
WORKDIR /app

# Copy package.json and install dependencies
COPY package*.json ./
RUN npm install
COPY . .

CMD ["npx", "ng", "serve", "--host", "0.0.0.0", "--port", "4300"]