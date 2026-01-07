# 1. Use the "Standard Sedan" base image (safe and reliable)
FROM node:20-slim

# 2. Create a folder inside the box
WORKDIR /app

# 3. Copy package info and install dependencies
COPY package*.json ./
RUN npm install

# 4. Copy the server code
COPY . .

# 5. Tell Docker we are using Port 4000 inside the box
EXPOSE 4000

# 6. Command to start the server
CMD ["node", "server.js"]